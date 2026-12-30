import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, ShieldAlert, ShieldCheck, ArrowRight } from "lucide-react";
import { useAPI } from "@/context/APIContext";
import { api } from "@/utils/apiClient";
import { toast } from "sonner";

const ZONE_OPTIONS: ReadonlyArray<{ code: string; label: string }> = [
  { code: "IE", label: "爱尔兰 (IE)" },
  { code: "FR", label: "法国 (FR)" },
  { code: "GB", label: "英国 (GB)" },
  { code: "DE", label: "德国 (DE)" },
  { code: "ES", label: "西班牙 (ES)" },
  { code: "PT", label: "葡萄牙 (PT)" },
  { code: "IT", label: "意大利 (IT)" },
  { code: "PL", label: "波兰 (PL)" },
  { code: "FI", label: "芬兰 (FI)" },
  { code: "LT", label: "立陶宛 (LT)" },
  { code: "CZ", label: "捷克 (CZ)" },
  { code: "NL", label: "荷兰 (NL)" },
  { code: "CA", label: "加拿大 (CA)" },
  { code: "US", label: "美国 (US)" },
  { code: "SG", label: "新加坡 (SG)" },
  { code: "AU", label: "澳大利亚 (AU)" },
];

const defaultZoneForEndpoint = (endpoint: string): string => {
  if (endpoint === "ovh-us") return "US";
  if (endpoint === "ovh-ca") return "CA";
  return "IE";
};

const APIAccountsPage = () => {
  const { accounts, currentAccountId, defaultAccountId, setCurrentAccount, refreshAccounts, checkAuthentication } = useAPI();
  const [totpEnabled, setTotpEnabled] = useState<boolean | null>(null);
  const [form, setForm] = useState({
    id: "",
    alias: "",
    appKey: "",
    appSecret: "",
    consumerKey: "",
    endpoint: "ovh-eu",
    zone: "IE",
  });
  const [zoneTouched, setZoneTouched] = useState(false);
  const [showValues, setShowValues] = useState({ appKey: false, appSecret: false, consumerKey: false });
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string>("");
  const [debugLoading, setDebugLoading] = useState(false);
  const [debugInfo, setDebugInfo] = useState<any | null>(null);
  const [debugError, setDebugError] = useState<string>("");

  const loadTotp = async () => {
    try {
      const res = await api.get("/auth/totp/status");
      setTotpEnabled(Boolean(res.data?.totpEnabled ?? res.data?.enabled));
    } catch {
      setTotpEnabled(false);
    }
  };

  useEffect(() => {
    refreshAccounts();
    loadTotp();
    const onTotpChange = () => loadTotp();
    window.addEventListener("totp:sudo-updated", onTotpChange);
    return () => window.removeEventListener("totp:sudo-updated", onTotpChange);
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === "zone") {
      setZoneTouched(true);
      setForm(prev => ({ ...prev, zone: value }));
      return;
    }
    if (name === "endpoint" && !editingId && !zoneTouched) {
      setForm(prev => ({ ...prev, endpoint: value, zone: defaultZoneForEndpoint(value) }));
      return;
    }
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const toggleShowValue = (field: 'appKey'|'appSecret'|'consumerKey') => {
    setShowValues(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const fillFromAccount = (acc: any) => {
    setEditingId(acc.id);
    setZoneTouched(false);
    setForm({
      id: acc.id || "",
      alias: acc.alias || "",
      appKey: "",
      appSecret: "",
      consumerKey: "",
      endpoint: acc.endpoint || "ovh-eu",
      zone: acc.zone || "IE",
    });
  };

  const resetForm = () => {
    setEditingId("");
    setZoneTouched(false);
    setForm({ id: "", alias: "", appKey: "", appSecret: "", consumerKey: "", endpoint: "ovh-eu", zone: "IE" });
  };

  const saveAccount = async () => {
    const editing = Boolean(editingId);
    const complete = form.appKey && form.appSecret && form.consumerKey;

    if (!editing && !complete) {
      toast.error("请填写 APP KEY / APP SECRET / CONSUMER KEY");
      return;
    }
    if (editing && (form.appKey || form.appSecret || form.consumerKey) && !complete) {
      toast.error("修改凭据时请同时填写三项，或全部留空保持原值");
      return;
    }

    setSaving(true);
    try {
      // 新建账户时自动解析账户ID、别名与结算子区域 (ovhSubsidiary)
      let idVal = form.id;
      let aliasVal = form.alias;
      let zoneVal = form.zone;
      if (!editing && complete) {
        try {
          const r = await api.post('/accounts/resolve-info', {
            appKey: form.appKey,
            appSecret: form.appSecret,
            consumerKey: form.consumerKey,
            endpoint: form.endpoint || 'ovh-eu'
          });
          if (r.data?.success) {
            idVal = r.data.customerCode || r.data.nichandle || '';
            if (!aliasVal) {
              aliasVal = r.data.email || idVal || '';
            }
            const detectedSubsidiary = typeof r.data.ovhSubsidiary === 'string'
              ? r.data.ovhSubsidiary.trim().toUpperCase()
              : '';
            if (!zoneTouched && detectedSubsidiary) {
              zoneVal = detectedSubsidiary;
            }
          }
        } catch {
          // Optional account metadata auto-fill; let backend resolve /me ovhSubsidiary if zone wasn't explicitly chosen
          if (!zoneTouched) {
            zoneVal = '';
          }
        }
      }

      const payload: any = {
        id: idVal,
        alias: aliasVal,
        endpoint: form.endpoint,
        zone: zoneVal,
      };
      if (form.appKey) payload.appKey = form.appKey;
      if (form.appSecret) payload.appSecret = form.appSecret;
      if (form.consumerKey) payload.consumerKey = form.consumerKey;
      const res = await api.post('/accounts', payload);
      if (res.data?.success) {
        toast.success("账户已保存");
        await refreshAccounts();
        await checkAuthentication();
        resetForm();
      } else {
        const msg = res.data?.message || res.data?.error || "保存失败";
        const m = typeof msg === 'string' ? msg.match(/OVH-Query-ID:\s*([^\s]+)/) : null;
        toast.error(m ? `保存失败：${msg} · QueryID: ${m[1]}` : `保存失败：${msg}`);
      }
    } catch (e: any) {
      if (e?.response?.status === 403 || e?.message === "已取消 2FA 二次验证") {
        // Handled globally by apiClient 2FA gatekeeper / step-up modal
      } else {
        const msg = e?.response?.data?.message || e?.response?.data?.error || e?.message || "保存失败";
        const m = typeof msg === 'string' ? msg.match(/OVH-Query-ID:\s*([^\s]+)/) : null;
        toast.error(m ? `保存失败：${msg} · QueryID: ${m[1]}` : `保存失败：${msg}`);
      }
    } finally {
      setSaving(false);
    }
  };

  const deleteAccount = async (id: string) => {
    try {
      const res = await api.delete(`/accounts/${id}`);
      if (res.data?.success) {
        toast.success("账户已删除");
        await refreshAccounts();
        await checkAuthentication();
      } else {
        toast.error(res.data?.message || res.data?.error || "删除失败");
      }
    } catch (e: any) {
      if (e?.response?.status !== 403 && e?.message !== "已取消 2FA 二次验证") {
        toast.error(e.response?.data?.message || e.response?.data?.error || e.message || "删除失败");
      }
    }
  };

  const setDefault = async (id: string) => {
    try {
      const res = await api.put('/accounts/default', { id });
      if (res.data?.success) {
        toast.success("默认账户已设置");
        await refreshAccounts();
      } else {
        toast.error(res.data?.error || "设置失败");
      }
    } catch (e: any) {
      toast.error(e.response?.data?.error || e.message || "设置失败");
    }
  };

  const fetchDebugInfo = async () => {
    setDebugLoading(true);
    setDebugError("");
    try {
      const res = await api.get('/debug/account');
      setDebugInfo(res.data);
    } catch (e: any) {
      setDebugError(e?.response?.data?.error || e?.message || '加载失败');
      setDebugInfo(null);
    } finally {
      setDebugLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold mb-1 cyber-glow-text">OVH API 账户管理</h1>
          <p className="text-cyber-muted text-sm">统一管理多个 OVHcloud 账户凭据与区域节点（AES-256-GCM 磁盘静态加密）</p>
        </div>
        {totpEnabled && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 self-start sm:self-auto">
            <ShieldCheck size={14} />
            <span>2FA 安全门禁已就绪</span>
          </span>
        )}
      </div>

      {totpEnabled === false && (
        <div className="cyber-panel p-4 border-amber-500/35 bg-amber-500/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <ShieldAlert size={18} className="text-amber-500 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm leading-relaxed">
              <span className="font-semibold text-amber-600 dark:text-amber-400 mr-1.5">
                请先开启双因素认证 (2FA)：
              </span>
              <span className="text-cyber-muted">
                新增、修改或删除 OVH API 密钥属于受保护高危操作。首次部署请先前往「系统与安全设置」绑定验证器，随后再填写并保存下方密钥。
              </span>
            </div>
          </div>
          <Link
            to="/settings#totp"
            className="cyber-button-primary text-xs px-3.5 py-2 inline-flex items-center justify-center gap-1.5 shrink-0 whitespace-nowrap"
          >
            <span>前往绑定 2FA</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <div className="cyber-panel p-5 space-y-4">

            <div className="pt-1">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-bold">{editingId ? `编辑账户 (${editingId})` : "OVH API 凭据"}</h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-xs text-cyber-muted hover:text-cyber-accent underline"
                  >
                    取消编辑
                  </button>
                )}
              </div>
              <div className="space-y-2">
                <div>
                  <label className="block text-cyber-muted mb-0.5 text-xs sm:text-sm">账户别名 (ALIAS)</label>
                  <input
                    type="text"
                    name="alias"
                    value={form.alias}
                    onChange={onChange}
                    className="cyber-input w-full text-sm"
                    placeholder="可选，留空自动使用邮箱或账户ID"
                  />
                </div>
                <div>
                  <label className="block text-cyber-muted mb-0.5 text-xs sm:text-sm">应用密钥 (APP KEY)</label>
                  <div className="relative">
                    <input
                      type={showValues.appKey ? 'text' : 'password'}
                      name="appKey"
                      value={form.appKey}
                      onChange={onChange}
                      className="cyber-input w-full pr-10 text-sm"
                      placeholder={editingId ? "已配置，留空不修改" : "xxxxxxxxxxxxxxxx"}
                    />
                    <button type="button" onClick={() => toggleShowValue('appKey')} className="absolute inset-y-0 right-0 px-3 text-cyber-muted hover:text-cyber-accent">
                      {showValues.appKey ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-cyber-muted mb-0.5">应用密钥 (APP SECRET)</label>
                  <div className="relative">
                    <input
                      type={showValues.appSecret ? 'text' : 'password'}
                      name="appSecret"
                      value={form.appSecret}
                      onChange={onChange}
                      className="cyber-input w-full pr-10"
                      placeholder={editingId ? "已配置，留空不修改" : "xxxxxxxxxxxxxxxx"}
                    />
                    <button type="button" onClick={() => toggleShowValue('appSecret')} className="absolute inset-y-0 right-0 px-3 text-cyber-muted hover:text-cyber-accent">
                      {showValues.appSecret ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-cyber-muted mb-0.5">消费者密钥 (CONSUMER KEY)</label>
                  <div className="relative">
                    <input
                      type={showValues.consumerKey ? 'text' : 'password'}
                      name="consumerKey"
                      value={form.consumerKey}
                      onChange={onChange}
                      className="cyber-input w-full pr-10"
                      placeholder={editingId ? "已配置，留空不修改" : "xxxxxxxxxxxxxxxx"}
                    />
                    <button type="button" onClick={() => toggleShowValue('consumerKey')} className="absolute inset-y-0 right-0 px-3 text-cyber-muted hover:text-cyber-accent">
                      {showValues.consumerKey ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-cyber-muted mb-0.5">API 节点 (ENDPOINT)</label>
                  <select name="endpoint" value={form.endpoint} onChange={onChange} className="cyber-input w-full">
                    <option value="ovh-eu">🇪🇺 欧洲 (ovh-eu) - eu.api.ovh.com</option>
                    <option value="ovh-us">🇺🇸 美国 (ovh-us) - api.us.ovhcloud.com</option>
                    <option value="ovh-ca">🇨🇦 加拿大 (ovh-ca) - ca.api.ovh.com</option>
                  </select>
                  <p className="text-xs text-cyan-400 mt-1">⚠️ 请选择与您OVH账户所在区域匹配的节点</p>
                </div>
              </div>
            </div>

            <div className="cyber-grid-line pt-4">
              <h2 className="text-xl font-bold mb-3">区域设置</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-cyber-muted mb-0.5">OVH 子公司 (ZONE)</label>
                  <p className="text-xs text-cyber-muted mb-1">默认自动识别 `/me` 所属子公司（支持 EU / CA / US / SG / AU）</p>
                  <select name="zone" value={form.zone} onChange={onChange} className="cyber-input w-full">
                    {ZONE_OPTIONS.map((opt) => (
                      <option key={opt.code} value={opt.code}>{opt.label}</option>
                    ))}
                    {form.zone && !ZONE_OPTIONS.some((opt) => opt.code === form.zone) && (
                      <option value={form.zone}>{form.zone}</option>
                    )}
                  </select>
                </div>
                <div className="flex items-end gap-2">
                  <button onClick={saveAccount} disabled={saving} className="cyber-button flex-1">{saving ? '保存中...' : (editingId ? '更新账户' : '保存账户')}</button>
                  {editingId && (
                    <button type="button" onClick={resetForm} disabled={saving} className="cyber-button px-3">取消编辑</button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="cyber-panel p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">账户列表</h2>
              <div className="flex items-center gap-2">
                <label className="text-xs text-cyber-muted">当前账户</label>
                <select
                  className="text-xs bg-cyber-bg/50 border border-cyber-accent/30 rounded px-2 py-1 text-cyber-text"
                  value={currentAccountId || ''}
                  onChange={(e) => setCurrentAccount(e.target.value)}
                >
                  <option value="">请选择账户</option>
                  {accounts.map((acc: any) => (
                    <option key={acc.id} value={acc.id}>{acc.alias || acc.id}</option>
                  ))}
                </select>
                <button onClick={fetchDebugInfo} className="cyber-button text-xs px-2 py-1">调试当前账户</button>
              </div>
            </div>

            {accounts.length === 0 && (
              <div className="text-sm text-cyber-muted">暂无账户</div>
            )}
            <div className="space-y-2">
              {accounts.map((acc: any) => {
                const isDefault = Boolean(acc.isDefault || acc.id === defaultAccountId);
                const isCurrent = acc.id === currentAccountId;
                return (
                  <div key={acc.id} className="flex items-center justify-between p-2 rounded border border-cyber-accent/30 bg-cyber-bg/30">
                    <div className="text-sm">
                      <div className="font-medium flex items-center gap-2">
                        <span>{acc.alias || acc.id}</span>
                        {acc.alias && acc.alias !== acc.id && (
                          <span className="text-xs text-cyber-muted">({acc.id})</span>
                        )}
                        {isDefault && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">默认</span>
                        )}
                        {isCurrent && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">当前</span>
                        )}
                      </div>
                      <div className="text-cyber-muted">{acc.endpoint} · {acc.zone}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      {!isDefault && (
                        <button className="cyber-button" onClick={() => setDefault(acc.id)}>设为默认</button>
                      )}
                      <button className="cyber-button" onClick={() => setCurrentAccount(acc.id)}>切换</button>
                      <button className="cyber-button" onClick={() => fillFromAccount(acc)}>编辑</button>
                      <button className="cyber-button" onClick={() => deleteAccount(acc.id)}>删除</button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="cyber-grid-line pt-3">
              <h3 className="font-medium mb-2">调试信息</h3>
              {debugLoading && <div className="text-xs text-cyber-muted">加载中...</div>}
              {debugError && <div className="text-xs text-red-400">{debugError}</div>}
              {debugInfo && (
                <div className="text-xs grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>请求头账户ID: {debugInfo.headerAccountId || '-'}</div>
                  <div>解析账户ID: {debugInfo.requestedAccountId || '-'}</div>
                  <div>账户存在: {String(debugInfo.exists)}</div>
                  <div>别名: {debugInfo.alias || '-'}</div>
                  <div>endpoint: {debugInfo.endpoint}</div>
                  <div>zone: {debugInfo.zone}</div>
                  <div>有AppKey: {String(debugInfo.hasAppKey)}</div>
                  <div>有AppSecret: {String(debugInfo.hasAppSecret)}</div>
                  <div>有ConsumerKey: {String(debugInfo.hasConsumerKey)}</div>
                  
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="cyber-panel p-6 space-y-4">
        <h2 className="text-lg font-bold mb-2">获取 OVH API 密钥</h2>
        <p className="text-cyber-muted text-sm">您需要从 OVH API 控制台获取 APP KEY、APP SECRET 和 CONSUMER KEY 才能使用本服务。</p>
        <div className="space-y-2">
          <p className="text-xs text-cyber-muted font-semibold mb-2">选择您的区域：</p>
          <div className="flex flex-wrap items-center gap-2">
            <a href="https://eu.api.ovh.com/createToken/" target="_blank" rel="noopener noreferrer" className="cyber-button text-xs inline-flex items-center h-8 px-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1.5 flex-shrink-0"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
              🇪🇺 欧洲 (ovh-eu)
            </a>
            <a href="https://api.us.ovhcloud.com/createToken/" target="_blank" rel="noopener noreferrer" className="cyber-button text-xs inline-flex items-center h-8 px-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1.5 flex-shrink-0"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
              🇺🇸 美国 (ovh-us)
            </a>
            <a href="https://ca.api.ovh.com/createToken/" target="_blank" rel="noopener noreferrer" className="cyber-button text-xs inline-flex items-center h-8 px-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1.5 flex-shrink-0"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
              🇨🇦 加拿大 (ovh-ca)
            </a>
          </div>
        </div>
        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3 mt-3">
          <p className="text-xs text-blue-300 font-semibold mb-1">重要提示</p>
          <ul className="text-xs text-blue-200 space-y-1">
            <li>• 美国区请选择 <code className="bg-blue-500/20 px-1 py-0.5 rounded">ovh-us</code> 并访问 api.us.ovhcloud.com</li>
            <li>• Endpoint值请填写 ovh-eu / ovh-us / ovh-ca（不是完整URL）</li>
            <li>• Zone值对应填写 IE / US / CA</li>
          </ul>
        </div>
        <div className="cyber-grid-line pt-4">
          <h3 className="font-medium mb-2">所需权限 (Rights)</h3>
          <p className="text-xs text-cyan-400 mb-3">在 OVH 创建 Token 时，请为每个 HTTP 方法添加 <code className="bg-cyan-500/20 px-1 py-0.5 rounded">/*</code> 完全放开权限：</p>
          <div className="text-cyber-muted text-sm space-y-2 bg-cyber-dark/50 p-3 rounded border border-cyber-accent/20">
            <div className="grid grid-cols-[80px_1fr] gap-3 items-center">
              <div className="font-mono text-cyber-accent font-semibold">GET</div>
              <div className="font-mono">/*</div>
            </div>
            <div className="grid grid-cols-[80px_1fr] gap-3 items-center">
              <div className="font-mono text-cyber-accent font-semibold">POST</div>
              <div className="font-mono">/*</div>
            </div>
            <div className="grid grid-cols-[80px_1fr] gap-3 items-center">
              <div className="font-mono text-cyber-accent font-semibold">PUT</div>
              <div className="font-mono">/*</div>
            </div>
            <div className="grid grid-cols-[80px_1fr] gap-3 items-center">
              <div className="font-mono text-cyber-accent font-semibold">DELETE</div>
              <div className="font-mono">/*</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default APIAccountsPage;