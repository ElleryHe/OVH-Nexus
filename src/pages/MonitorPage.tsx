import { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { api } from '@/utils/apiClient';
import { toast } from 'sonner';
import {
  Bell,
  BellOff,
  Plus,
  Trash2,
  Settings,
  RefreshCw,
  History,
  ChevronUp,
  ChevronDown,
  ExternalLink,
  Filter,
  AlertTriangle,
  Edit3,
  Cpu,
  Play,
  Square,
  Zap,
} from 'lucide-react';
import { useAPI } from '@/context/APIContext';
import { useLocale } from '@/context/LocaleContext';
import { useIsMobile } from '@/hooks/use-mobile';
import { useToast } from '@/components/ToastContainer';
import { DCLabel } from '@/components/DCLabel';
import { AvailabilityBadge, StatusBadge } from '@/components/AvailabilityBadge';
import { getAvailabilityTierMeta } from '@/lib/availabilityTiers';
import { QuickMonitorDialog } from '@/components/QuickMonitorDialog';
import {
  useCatalogDictionary,
  resolvePlanDisplay,
  formatMemoryCode,
  formatStorageCode,
  getCurrencySymbol,
} from '@/utils/hardwareFormat';
import type {
  CatalogPromotionsResponse,
  StockSubscription,
  StockTarget,
  SkuChangeRecord,
} from '@/types';

interface MonitorStatus {
  running: boolean;
  subscriptions_count: number;
  known_servers_count: number;
  check_interval: number;
}

interface HistoryEntry {
  timestamp: string;
  datacenter: string;
  status: string;
  changeType: string;
  oldStatus: string | null;
  configKey?: string;
  config?: {
    memory: string;
    storage: string;
    display: string;
  };
}

const MonitorPage = () => {
  const isMobile = useIsMobile();
  const { locale, t } = useLocale();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const filterPlanCode = (searchParams.get('planCode') || '').trim();
  const catalogDict = useCatalogDictionary();
  const { currentAccountId } = useAPI();
  const { showConfirm } = useToast();

  const [subscriptions, setSubscriptions] = useState<StockSubscription[]>([]);
  const [promotions, setPromotions] = useState<CatalogPromotionsResponse | null>(null);
  const [monitorStatus, setMonitorStatus] = useState<MonitorStatus>({
    running: false,
    subscriptions_count: 0,
    known_servers_count: 0,
    check_interval: 5,
  });
  const [skuChanges, setSkuChanges] = useState<SkuChangeRecord[]>([]);
  const [skuTotalIndexed, setSkuTotalIndexed] = useState<number>(0);
  const [showSkuHistory, setShowSkuHistory] = useState<boolean>(false);
  const [isCheckingSku, setIsCheckingSku] = useState<boolean>(false);
  const [isTogglingEngine, setIsTogglingEngine] = useState<boolean>(false);

  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPlanCodeInput, setNewPlanCodeInput] = useState('');
  const [editingSub, setEditingSub] = useState<{
    planCode: string;
    serverName?: string;
    subscription?: StockSubscription | null;
  } | null>(null);

  const [expandedHistory, setExpandedHistory] = useState<string | null>(null);
  const [historyData, setHistoryData] = useState<
    Record<string, HistoryEntry[]>
  >({});
  const prevSubscriptionsRef = useRef<StockSubscription[]>([]);
  const currentSubscriptionsRef = useRef<StockSubscription[]>([]);
  const loadingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const loadSubscriptions = async (isRefresh = false) => {
    if (isRefresh) {
      setIsRefreshing(true);
    } else {
      loadingTimeoutRef.current = setTimeout(() => {
        setIsLoading(true);
      }, 150);
    }
    try {
      const response = await api.get('/monitor/subscriptions');
      const newData = (
        Array.isArray(response.data) ? response.data : []
      ) as StockSubscription[];

      currentSubscriptionsRef.current = newData;
      setSubscriptions(newData);
      prevSubscriptionsRef.current = newData;
      if (loadingTimeoutRef.current) {
        clearTimeout(loadingTimeoutRef.current);
        loadingTimeoutRef.current = null;
      }
      setIsLoading(false);
    } catch {
      if (loadingTimeoutRef.current) {
        clearTimeout(loadingTimeoutRef.current);
        loadingTimeoutRef.current = null;
      }
      if (!isRefresh) {
        toast.error('加载订阅失败');
      }
      setIsLoading(false);
    } finally {
      setIsRefreshing(false);
    }
  };

  const loadMonitorStatus = async () => {
    try {
      const response = await api.get('/monitor/status');
      setMonitorStatus(response.data);
    } catch {
      // ignore
    }
  };

  const handleToggleMonitorEngine = async () => {
    if (isTogglingEngine) return;
    const willStop = monitorStatus.running;
    setIsTogglingEngine(true);
    try {
      await api.post(willStop ? '/monitor/stop' : '/monitor/start');
      setMonitorStatus((prev) => ({ ...prev, running: !willStop }));
      toast.success(
        willStop ? t('monitor.engineStoppedToast') : t('monitor.engineStartedToast')
      );
      await loadMonitorStatus();
    } catch (err: unknown) {
      const errObj = err as { response?: { data?: { message?: string } }; message?: string };
      toast.error(
        `${t('monitor.engineToggleFailed')}${
          errObj.response?.data?.message || errObj.message
            ? `: ${errObj.response?.data?.message || errObj.message}`
            : ''
        }`
      );
    } finally {
      setIsTogglingEngine(false);
    }
  };

  const loadSkuChanges = useCallback(async () => {
    try {
      const res = await api.get('/sku/changes?limit=100');
      if (res.data) {
        setSkuChanges(res.data.changes || []);
        setSkuTotalIndexed(res.data.status?.totalSkus || 0);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleManualSkuCheck = async () => {
    setIsCheckingSku(true);
    try {
      const res = await api.post('/sku/check');
      if (res.data) {
        setSkuChanges(res.data.changes || []);
        setSkuTotalIndexed(res.data.status?.totalSkus || 0);
      }
      toast.success('已同步最新货架 SKU 基线与变动');
    } catch (err: any) {
      toast.error(
        '同步 SKU 变动失败: ' + (err.response?.data?.message || err.message)
      );
    } finally {
      setIsCheckingSku(false);
    }
  };

  const handleOpenAddModal = (e: React.FormEvent) => {
    e.preventDefault();
    const code = newPlanCodeInput.trim();
    if (!code) {
      toast.error('请输入服务器型号 (planCode)');
      return;
    }
    const existing = subscriptions.find(
      (s) => s.planCode.toLowerCase() === code.toLowerCase()
    );
    setShowAddForm(false);
    setNewPlanCodeInput('');
    setEditingSub({
      planCode: code,
      serverName: existing?.serverName,
      subscription: existing || null,
    });
  };

  const handleRemoveSubscription = async (planCode: string) => {
    const confirmed = await showConfirm({
      title: '取消订阅',
      message: `确定要取消订阅 ${planCode} 吗？`,
      confirmText: '确定',
      cancelText: '取消',
    });

    if (!confirmed) return;

    try {
      await api.delete(`/monitor/subscriptions/${encodeURIComponent(planCode)}`);
      toast.success(`已取消订阅 ${planCode}`);
      const current = prevSubscriptionsRef.current || [];
      prevSubscriptionsRef.current = current.filter(
        (s) => s.planCode !== planCode
      );
      currentSubscriptionsRef.current =
        currentSubscriptionsRef.current.filter((s) => s.planCode !== planCode);
      loadSubscriptions(true);
      loadMonitorStatus();
    } catch {
      toast.error('取消订阅失败');
    }
  };

  const handleClearAll = async () => {
    const confirmed = await showConfirm({
      title: '清空所有订阅',
      message: '确定要清空所有订阅吗？此操作不可撤销。',
      confirmText: '确定清空',
      cancelText: '取消',
    });

    if (!confirmed) return;

    try {
      const response = await api.delete('/monitor/subscriptions/clear');
      toast.success(`已清空 ${response.data.count} 个订阅`);
      prevSubscriptionsRef.current = [];
      currentSubscriptionsRef.current = [];
      loadSubscriptions(true);
      loadMonitorStatus();
    } catch {
      toast.error('清空订阅失败');
    }
  };

  const loadHistory = async (planCode: string) => {
    try {
      const response = await api.get(
        `/monitor/subscriptions/${encodeURIComponent(planCode)}/history`
      );
      setHistoryData((prev) => ({
        ...prev,
        [planCode]: response.data.history || [],
      }));
    } catch {
      toast.error('加载历史记录失败');
    }
  };

  const toggleHistory = async (planCode: string) => {
    if (expandedHistory === planCode) {
      setExpandedHistory(null);
    } else {
      setExpandedHistory(planCode);
      if (!historyData[planCode]) {
        await loadHistory(planCode);
      }
    }
  };

  const loadPromotions = useCallback(async () => {
    try {
      const res = await api.get('/catalog/promotions');
      if (res.data && Array.isArray(res.data.campaigns)) {
        setPromotions(res.data as CatalogPromotionsResponse);
      }
    } catch {
      // non-fatal
    }
  }, []);

  useEffect(() => {
    loadSkuChanges();
    loadPromotions();
    loadSubscriptions();
    loadMonitorStatus();

    const interval = setInterval(() => {
      loadMonitorStatus();
      loadSubscriptions(true);
    }, 30000);

    return () => {
      clearInterval(interval);
      if (loadingTimeoutRef.current) {
        clearTimeout(loadingTimeoutRef.current);
        loadingTimeoutRef.current = null;
      }
    };
  }, [currentAccountId, loadSkuChanges, loadPromotions]);

  const renderSkuChangeBadge = (chg: SkuChangeRecord) => {
    if (chg.type === 'replaced') {
      return (
        <span className="px-2 py-0.5 rounded font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30">
          {t('sku.replaced', {
            oldCode: chg.replacedFrom || 'old',
            newCode: chg.planCode || chg.skuKey,
          })}
        </span>
      );
    }
    if (chg.saleStarted) {
      return (
        <span className="px-2 py-0.5 rounded font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
          {t('sku.saleStarted')}
        </span>
      );
    }
    if (chg.listingState === 'announced') {
      return (
        <span className="px-2 py-0.5 rounded font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
          {t('announced.skuAdded')}
        </span>
      );
    }
    if (
      chg.type === 'presale' ||
      (chg.type === 'added' && chg.listingState === 'presale')
    ) {
      return (
        <span className="px-2 py-0.5 rounded font-semibold bg-purple-500/15 text-purple-400 border border-purple-500/30">
          {t('presale.skuAdded')}
        </span>
      );
    }
    if (chg.type === 'added' || chg.type === 'listed') {
      return (
        <span className="px-2 py-0.5 rounded font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
          {t('sku.newListed')}
        </span>
      );
    }
    if (chg.type === 'removed') {
      return (
        <span className="px-2 py-0.5 rounded font-semibold bg-red-500/15 text-red-400 border border-red-500/30">
          {t('sku.removedBadge')}
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 rounded font-semibold bg-cyber-accent/15 text-cyber-accent border border-cyber-accent/30">
        {t('sku.configChangedBadge')}
      </span>
    );
  };

  return (
    <div className="space-y-3 sm:space-y-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1
          className={`${
            isMobile ? 'text-2xl' : 'text-3xl'
          } font-bold mb-1 cyber-glow-text`}
        >
          独服库存与货架监控
        </h1>
        <p className="text-cyber-muted text-sm">
          支持按配置（内存 + 硬盘）精确监控、最高月价保护上限自动下单与货架 SKU 变动追踪
        </p>
      </motion.div>

      {/* 监控状态控制栏 */}
      <div className="cyber-panel px-3.5 py-2.5 sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
            <div className="flex items-center gap-2 min-w-0">
              {monitorStatus.running ? (
                <div className="w-8 h-8 flex items-center justify-center bg-emerald-100 dark:bg-emerald-500/20 border border-emerald-300 dark:border-emerald-400/40 rounded-md shrink-0">
                  <Bell className="text-emerald-800 dark:text-emerald-300" size={16} />
                </div>
              ) : (
                <div className="w-8 h-8 flex items-center justify-center bg-slate-100 dark:bg-zinc-800 border border-slate-300 dark:border-zinc-700 rounded-md shrink-0">
                  <BellOff className="text-slate-700 dark:text-zinc-300" size={16} />
                </div>
              )}
              <h3 className="text-sm sm:text-base font-semibold text-cyber-text whitespace-nowrap">
                监控状态
              </h3>
              <StatusBadge tone={monitorStatus.running ? 'success' : 'muted'}>
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    monitorStatus.running
                      ? 'bg-emerald-600 dark:bg-emerald-300 animate-pulse'
                      : 'bg-slate-600 dark:bg-zinc-400'
                  }`}
                />
                <span>
                  {monitorStatus.running
                    ? t('monitor.statusRunning')
                    : t('monitor.statusStopped')}
                </span>
              </StatusBadge>
            </div>

            <div className="hidden sm:block h-4 w-px bg-cyber-grid shrink-0" aria-hidden="true" />

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyber-dark border border-cyber-grid text-xs whitespace-nowrap">
                <span className="text-cyber-muted">订阅数</span>
                <span className="font-bold font-mono tabular-nums text-cyber-accent">
                  {monitorStatus.subscriptions_count}
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyber-dark border border-cyber-grid text-xs whitespace-nowrap">
                <span className="text-cyber-muted">检查间隔</span>
                <span className="font-bold font-mono tabular-nums text-cyber-accent">
                  {monitorStatus.check_interval}s
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyber-dark border border-cyber-grid text-xs whitespace-nowrap">
                <span className="text-cyber-muted">已知服务器</span>
                <span className="font-bold font-mono tabular-nums text-cyber-accent">
                  {monitorStatus.known_servers_count}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleMonitorEngine}
              disabled={isTogglingEngine}
              className={`text-xs sm:text-sm px-3 py-1.5 rounded-md font-semibold border inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors disabled:opacity-50 ${
                monitorStatus.running
                  ? 'cyber-button bg-rose-50 text-rose-800 border-rose-300 hover:bg-rose-100 hover:text-rose-900 hover:border-rose-400 dark:bg-rose-500/15 dark:text-rose-200 dark:border-rose-400/40 dark:hover:bg-rose-500/25 dark:hover:text-rose-100'
                  : 'cyber-button-primary'
              }`}
            >
              {monitorStatus.running ? (
                <Square size={13} className="shrink-0" />
              ) : (
                <Play size={13} className="shrink-0" />
              )}
              <span>
                {isTogglingEngine
                  ? monitorStatus.running
                    ? t('monitor.engineStopping')
                    : t('monitor.engineStarting')
                  : monitorStatus.running
                  ? t('monitor.engineStop')
                  : t('monitor.engineStart')}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                loadSubscriptions(true);
                loadMonitorStatus();
                loadSkuChanges();
              }}
              disabled={isRefreshing}
              className="cyber-button text-xs sm:text-sm py-1.5 px-3 flex items-center gap-1.5 whitespace-nowrap"
            >
              <RefreshCw
                size={isMobile ? 14 : 15}
                className={`shrink-0 ${isRefreshing ? 'animate-spin' : ''}`}
              />
              <span>刷新</span>
            </button>
          </div>
        </div>
      </div>

      {/* SKU 货架变动监控记录面板 */}
      <div className="cyber-panel py-2.5 px-3.5 border-cyber-accent/30">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowSkuHistory((prev) => !prev)}
            className="flex flex-wrap items-center gap-2 text-left font-semibold text-sm sm:text-base text-cyber-text hover:text-cyber-accent transition-colors min-w-0"
          >
            <History className="w-4 h-4 text-cyber-accent shrink-0" />
            <span>货架 SKU 变动历史（上新 / 开售 / 换代 / 下架）</span>
            <span className="px-2 py-0.5 text-xs rounded-full bg-cyber-accent/15 text-cyber-accent font-mono">
              {skuChanges.length}
            </span>
            {skuTotalIndexed > 0 && (
              <span className="text-xs text-cyber-muted font-normal hidden sm:inline">
                （已收录 {skuTotalIndexed} 款）
              </span>
            )}
            {showSkuHistory ? (
              <ChevronUp className="w-4 h-4 text-cyber-muted shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-cyber-muted shrink-0" />
            )}
          </button>

          <button
            type="button"
            onClick={handleManualSkuCheck}
            disabled={isCheckingSku}
            className="cyber-button text-xs py-1.5 px-3 flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 shrink-0 ${isCheckingSku ? 'animate-spin' : ''}`}
            />
            <span>{isCheckingSku ? '检测中...' : '立即检测 SKU'}</span>
          </button>
        </div>

        {showSkuHistory && (
          <div className="mt-3 pt-3 border-t border-cyber-grid space-y-2 max-h-72 overflow-y-auto">
            {skuChanges.length === 0 ? (
              <p className="text-xs text-cyber-muted text-center py-4">
                暂无 SKU 货架变动记录
              </p>
            ) : (
              skuChanges.map((chg) => (
                <div
                  key={chg.id}
                  className="p-2.5 rounded-lg border border-cyber-grid bg-cyber-bg flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {renderSkuChangeBadge(chg)}
                      <span className="font-bold text-cyber-text text-sm">
                        {chg.name}
                      </span>
                      <span className="font-mono text-cyber-muted">
                        (
                        {chg.type === 'replaced' && chg.replacedFrom
                          ? `${chg.replacedFrom} → ${chg.planCode || chg.skuKey}`
                          : chg.planCode || chg.skuKey}
                        )
                      </span>
                      {chg.cpuText && (
                        <span className="text-cyber-muted">· {chg.cpuText}</span>
                      )}
                    </div>
                    {(chg.memorySummary || chg.storageSummary) && (
                      <div className="text-cyber-muted">
                        {chg.memorySummary && (
                          <span>内存: {chg.memorySummary} </span>
                        )}
                        {chg.storageSummary && (
                          <span>· 存储: {chg.storageSummary}</span>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="flex sm:flex-col items-end justify-between gap-1 text-right flex-shrink-0">
                    <span className="text-cyber-muted font-mono text-[11px]">
                      {new Date(chg.timestamp).toLocaleString('zh-CN')}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* 订阅列表 */}
      <div className="cyber-panel p-3 sm:p-4">
        <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
          <h4 className="font-semibold flex items-center gap-2 min-w-0">
            <Settings size={18} className="shrink-0" />
            <span>配置级监控订阅列表</span>
          </h4>
          <div className="flex flex-wrap items-center gap-2">
            {subscriptions.length > 0 && (
              <button
                onClick={handleClearAll}
                className="cyber-button text-xs sm:text-sm flex items-center gap-1.5 whitespace-nowrap bg-rose-50 border-rose-300 text-rose-800 hover:bg-rose-100 dark:bg-rose-500/15 dark:border-rose-400/40 dark:text-rose-200 dark:hover:bg-rose-500/25"
              >
                <Trash2 size={14} className="shrink-0" />
                <span>清空全部</span>
              </button>
            )}
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="cyber-button text-xs sm:text-sm flex items-center gap-1.5 whitespace-nowrap bg-cyber-accent/15 border-cyber-accent/40 text-cyber-accent hover:bg-cyber-accent/25"
            >
              <Plus size={14} className="shrink-0" />
              <span>添加订阅</span>
            </button>
          </div>
        </div>

        {/* 快速输入型号并打开多目标配置弹窗 */}
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mb-4 p-4 bg-cyber-grid/10 rounded border border-cyber-accent/20"
          >
            <form
              onSubmit={handleOpenAddModal}
              className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3"
            >
              <div className="flex-1">
                <label className="block text-xs text-cyber-muted mb-1">
                  输入服务器型号 (planCode)，下一步选择具体配置与最高月价上限 *
                </label>
                <input
                  type="text"
                  value={newPlanCodeInput}
                  onChange={(e) => setNewPlanCodeInput(e.target.value)}
                  placeholder="例如: 24ska01 或 25rise01-v1"
                  className="cyber-input w-full text-sm"
                  required
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="cyber-button px-4 py-2 text-xs font-semibold bg-cyber-accent text-white border-cyber-accent"
                >
                  配置监控目标 →
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="cyber-button px-4 py-2 text-xs"
                >
                  取消
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {filterPlanCode && (
          <div className="mb-3 px-3 py-2 rounded-md border border-cyber-accent/40 bg-cyber-accent/10 flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-cyber-accent font-medium">
              <Filter size={14} />
              <span>
                {t('monitor.filterPlanCodeBanner', { planCode: filterPlanCode })}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                searchParams.delete('planCode');
                setSearchParams(searchParams);
              }}
              className="px-2 py-0.5 rounded bg-cyber-surface border border-cyber-grid text-cyber-text hover:border-cyber-accent/50 transition-colors"
            >
              {t('monitor.clearFilter')}
            </button>
          </div>
        )}

        {(() => {
          const baseSubscriptions =
            isLoading && prevSubscriptionsRef.current.length > 0
              ? prevSubscriptionsRef.current
              : subscriptions;
          const displaySubscriptions = filterPlanCode
            ? baseSubscriptions.filter(
                (s) => s.planCode.toLowerCase() === filterPlanCode.toLowerCase()
              )
            : baseSubscriptions;

          if (displaySubscriptions.length === 0) {
            return (
              <div className="text-center text-cyber-muted py-12">
                <Bell size={48} className="mx-auto mb-4 opacity-30" />
                <p>暂无监控订阅</p>
                <p className="text-sm mt-2">
                  点击右上角「添加订阅」或在「实时库存矩阵 / 服务器目录」中点击「快速监控」
                </p>
              </div>
            );
          }

          return (
            <div className="space-y-3">
              {displaySubscriptions.map((sub) => {
                const planMeta = resolvePlanDisplay(
                  sub.planCode,
                  '',
                  locale,
                  catalogDict
                );
                const isHighlighted =
                  filterPlanCode &&
                  sub.planCode.toLowerCase() === filterPlanCode.toLowerCase();

                // Normalize targets (fallback to 1 synthesized target if legacy subscription has no targets array)
                const effectiveTargets: StockTarget[] =
                  Array.isArray(sub.targets) && sub.targets.length > 0
                    ? sub.targets
                    : [
                        {
                          id: 'legacy-1',
                          configKey: '',
                          options: [],
                          label: '',
                          datacenters: sub.datacenters || [],
                          notifyAvailable: sub.notifyAvailable,
                          notifyUnavailable: sub.notifyUnavailable,
                          autoOrder: Boolean(sub.autoOrder),
                          quantity: sub.autoOrderQuantity || 1,
                          currency: planMeta.currency || 'EUR',
                          lastStatus: sub.lastStatus || {},
                        },
                      ];

                const anyTargetAutoOrder =
                  Boolean(sub.autoOrder) ||
                  effectiveTargets.some((tItem) => tItem.autoOrder);

                return (
                  <motion.div
                    key={sub.planCode}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`bg-cyber-grid/10 rounded-lg border transition-colors overflow-hidden ${
                      isHighlighted
                        ? 'border-cyber-accent/60 ring-2 ring-cyber-accent/30 bg-cyber-accent/5'
                        : 'border-cyber-accent/20 hover:border-cyber-accent/40'
                    }`}
                  >
                    {/* Legacy Auto-Order Paused Warning Banner (WCAG AA light & dark) */}
                    {sub.needsConfigSelection && (
                      <div className="px-3.5 py-2.5 bg-amber-50 dark:bg-amber-500/15 border-b border-amber-300 dark:border-amber-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-amber-900 dark:text-amber-200">
                        <div className="flex items-start sm:items-center gap-2 min-w-0">
                          <AlertTriangle
                            size={15}
                            className="text-amber-700 dark:text-amber-300 shrink-0 mt-0.5 sm:mt-0"
                          />
                          <span className="font-medium">
                            {t('monitor.legacyAutoOrderPausedBanner')}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setEditingSub({
                              planCode: sub.planCode,
                              serverName: sub.serverName || planMeta.name,
                              subscription: sub,
                            })
                          }
                          className="cyber-action-btn px-2.5 py-1 rounded bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-400 dark:bg-amber-500/25 dark:hover:bg-amber-500/35 dark:text-amber-100 dark:border-amber-400/50 font-semibold gap-1 self-start sm:self-auto whitespace-nowrap shrink-0"
                        >
                          <Edit3 size={12} />
                          <span>{t('monitor.selectConfigAction')}</span>
                        </button>
                      </div>
                    )}

                    <div className="p-3.5 space-y-3">
                      {/* Card Header (stacks cleanly on 390px mobile) */}
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2.5">
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-bold text-cyber-accent text-base break-words">
                              {sub.serverName || planMeta.name}
                            </p>
                            {planMeta.regionLabel && (
                              <span className="px-1.5 py-0.5 text-[11px] rounded bg-cyber-accent/15 text-cyber-accent border border-cyber-accent/30 whitespace-nowrap">
                                {planMeta.regionLabel}
                              </span>
                            )}
                            <span className="px-2 py-0.5 text-xs font-mono rounded bg-cyber-grid/40 text-cyber-muted whitespace-nowrap">
                              SKU: {sub.planCode}
                            </span>
                            <span className="px-2 py-0.5 text-[11px] rounded-full bg-cyber-accent/15 text-cyber-accent font-medium whitespace-nowrap">
                              {t('monitor.targetCountBadge', {
                                count: effectiveTargets.length,
                              })}
                            </span>
                            {planMeta.cpuText &&
                              !sub.serverName?.includes(planMeta.cpuText) && (
                                <span className="text-xs text-cyber-muted">
                                  · {planMeta.cpuText}
                                </span>
                              )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {anyTargetAutoOrder && (
                            <button
                              type="button"
                              onClick={() =>
                                navigate(
                                  `/queue?planCode=${encodeURIComponent(
                                    sub.planCode
                                  )}`
                                )
                              }
                              className="cyber-action-btn text-xs px-2 py-1 rounded bg-indigo-50 text-indigo-800 border border-indigo-300 hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-200 dark:border-indigo-400/40 dark:hover:bg-indigo-500/25 transition-colors gap-1 whitespace-nowrap"
                            >
                              <span>{t('monitor.viewQueueTasks')}</span>
                              <ExternalLink size={11} />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              setEditingSub({
                                planCode: sub.planCode,
                                serverName: sub.serverName || planMeta.name,
                                subscription: sub,
                              })
                            }
                            className="cyber-action-btn px-2.5 py-1 text-xs font-medium text-cyber-accent bg-cyber-accent/10 hover:bg-cyber-accent/20 border border-cyber-accent/30 rounded transition-colors gap-1 whitespace-nowrap"
                            title={t('monitor.editSubscription')}
                          >
                            <Edit3 size={13} />
                            <span>{t('monitor.editSubscription')}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleHistory(sub.planCode)}
                            className="cyber-icon-btn p-1.5 text-cyber-accent hover:bg-cyber-accent/10 border border-transparent hover:border-cyber-accent/30 rounded transition-colors"
                            title="查看历史记录"
                          >
                            {expandedHistory === sub.planCode ? (
                              <ChevronUp size={16} />
                            ) : (
                              <History size={16} />
                            )}
                          </button>
                          <span className="h-4 w-px bg-cyber-grid/80 mx-0.5" aria-hidden="true" />
                          <button
                            type="button"
                            onClick={() =>
                              handleRemoveSubscription(sub.planCode)
                            }
                            className="cyber-icon-btn p-1.5 text-rose-700 dark:text-rose-300 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/30 rounded transition-colors"
                            title="删除订阅"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>

                      {/* Per-Target List (Two-Tier Operational State Hierarchy) */}
                      <div className="space-y-2">
                        {effectiveTargets.map((target, idx) => {
                          const symbol = getCurrencySymbol(
                            target.currency || planMeta.currency
                          );
                          const statusSource =
                            target.lastStatus &&
                            Object.keys(target.lastStatus).length > 0
                              ? target.lastStatus
                              : sub.lastStatus || {};
                          const dcList =
                            target.datacenters && target.datacenters.length > 0
                              ? target.datacenters
                              : Object.keys(statusSource);

                          const isLegacyPaused = Boolean(sub.needsConfigSelection);
                          const isArmed = !isLegacyPaused && Boolean(target.autoOrder);

                          return (
                            <div
                              key={target.id || idx}
                              className="p-2.5 rounded-md border border-cyber-grid/70 bg-cyber-bg/40 space-y-2 text-xs"
                            >
                              {/* Tier 1: Target Spec + Primary Operational State */}
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                                  <span className="px-1.5 py-0.5 rounded bg-cyber-grid/50 text-cyber-muted font-mono text-[10px]">
                                    #{idx + 1}
                                  </span>
                                  <Cpu
                                    size={13}
                                    className="text-cyber-accent shrink-0"
                                  />
                                  <span className="font-semibold text-cyber-text break-words">
                                    {target.configKey
                                      ? target.label || target.configKey
                                      : t('quickMonitor.anyConfigNotifyOnly')}
                                  </span>
                                  {target.configKey && (
                                    <span className="text-[11px] font-mono text-cyber-muted">
                                      ({target.configKey})
                                    </span>
                                  )}
                                </div>

                                <div className="flex flex-wrap items-center gap-1.5">
                                  {isLegacyPaused ? (
                                    <StatusBadge tone="warning">
                                      <AlertTriangle size={11} />
                                      <span>{t('monitor.stateLegacyPaused')}</span>
                                    </StatusBadge>
                                  ) : isArmed ? (
                                    <>
                                      <StatusBadge tone="info">
                                        <Zap size={11} />
                                        <span>
                                          {t('monitor.stateArmed')} · {t('monitor.autoOrderQtyBadge', { qty: target.quantity || 1 })}
                                        </span>
                                      </StatusBadge>
                                      {typeof target.maxMonthlyPrice === 'number' &&
                                        target.maxMonthlyPrice > 0 && (
                                          <StatusBadge tone="success" className="font-mono">
                                            {t('monitor.priceCapBadge', {
                                              price: `${symbol}${target.maxMonthlyPrice.toFixed(2)}`,
                                            })}
                                          </StatusBadge>
                                        )}
                                    </>
                                  ) : (
                                    <StatusBadge tone="muted">
                                      <Bell size={11} />
                                      <span>{t('monitor.stateNotifyOnly')}</span>
                                    </StatusBadge>
                                  )}
                                </div>
                              </div>

                              {/* Tier 2: Muted Secondary Metadata (Billing, Coupon, Alert Triggers) */}
                              {(target.pricingMode ||
                                target.coupon ||
                                target.notifyAvailable ||
                                target.notifyUnavailable) && (
                                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                                  {target.pricingMode && (
                                    <span className="px-2 py-0.5 rounded border border-cyber-grid bg-cyber-surface text-cyber-muted font-medium">
                                      {(() => {
                                        const k = `billing.modeShort.${target.pricingMode}`;
                                        const lbl = t(k);
                                        return lbl !== k ? lbl : target.pricingMode;
                                      })()}
                                    </span>
                                  )}
                                  {target.coupon && (
                                    <span className="px-2 py-0.5 rounded border border-amber-300 dark:border-amber-500/35 bg-amber-50 dark:bg-amber-500/10 text-amber-900 dark:text-amber-200 font-mono">
                                      {t('coupon.badge', { coupon: target.coupon })}
                                    </span>
                                  )}
                                  {target.notifyAvailable && (
                                    <span className="px-2 py-0.5 rounded border border-cyber-grid bg-cyber-surface text-cyber-muted">
                                      有货提醒
                                    </span>
                                  )}
                                  {target.notifyUnavailable && (
                                    <span className="px-2 py-0.5 rounded border border-cyber-grid bg-cyber-surface text-cyber-muted">
                                      无货提醒
                                    </span>
                                  )}
                                </div>
                              )}

                              {/* Per-DC SLA Status Badges (shared 8-tier taxonomy) */}
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-[11px] text-cyber-muted">
                                  {target.datacenters &&
                                  target.datacenters.length > 0
                                    ? '监控机房:'
                                    : '全机房监控:'}
                                </span>
                                {dcList.length > 0 ? (
                                  dcList.map((dc) => {
                                    const st = statusSource[dc.toLowerCase()] || statusSource[dc];
                                    return (
                                      <AvailabilityBadge
                                        key={dc}
                                        availability={st}
                                        locale={locale}
                                        showPrefix={
                                          <span className="font-sans font-semibold">
                                            <DCLabel code={dc} mode="compact" />
                                          </span>
                                        }
                                      />
                                    );
                                  })
                                ) : (
                                  <span className="text-[11px] text-cyber-muted">
                                    全部数据中心（等待首轮检测）
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* 历史记录展开区域 */}
                    {expandedHistory === sub.planCode && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-cyber-accent/20 bg-cyber-grid/5"
                      >
                        <div className="p-3">
                          <div className="flex items-center gap-2 mb-3">
                            <History size={14} className="text-cyber-accent" />
                            <span className="text-sm font-medium text-cyber-accent">
                              变化历史
                            </span>
                          </div>

                          {historyData[sub.planCode]?.length > 0 ? (
                            <div className="space-y-2 max-h-64 overflow-y-auto">
                              {historyData[sub.planCode].map((entry, index) => {
                                const resolvedStatus =
                                  entry.status ||
                                  (entry.changeType === 'available'
                                    ? 'available'
                                    : 'unavailable');
                                const tierMeta = getAvailabilityTierMeta(
                                  resolvedStatus,
                                  locale
                                );
                                const dotClass =
                                  tierMeta.emphasis === 'high'
                                    ? 'bg-emerald-600 dark:bg-emerald-400'
                                    : tierMeta.emphasis === 'medium'
                                    ? 'bg-amber-600 dark:bg-amber-400'
                                    : 'bg-slate-400 dark:bg-zinc-500';
                                return (
                                  <div
                                    key={index}
                                    className="flex items-start gap-3 p-2 bg-cyber-grid/10 rounded text-xs"
                                  >
                                    <div className="flex-shrink-0 mt-1.5">
                                      <div
                                        className={`w-2 h-2 rounded-full ${dotClass}`}
                                      />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center gap-1.5 flex-wrap">
                                        <span className="font-medium text-cyber-accent">
                                          <DCLabel
                                            code={entry.datacenter}
                                            mode="full"
                                          />
                                        </span>
                                        {entry.oldStatus ? (
                                          <span className="inline-flex items-center gap-1 flex-wrap">
                                            <AvailabilityBadge
                                              availability={entry.oldStatus}
                                            />
                                            <span
                                              className="text-cyber-muted text-[10px]"
                                              aria-hidden="true"
                                            >
                                              →
                                            </span>
                                            <AvailabilityBadge
                                              availability={resolvedStatus}
                                            />
                                          </span>
                                        ) : (
                                          <AvailabilityBadge
                                            availability={resolvedStatus}
                                          />
                                        )}
                                      </div>
                                    {(entry.config || entry.configKey) && (
                                      <div className="text-xs text-cyber-muted mt-1">
                                        <span className="inline-block px-2 py-0.5 bg-cyber-accent/10 rounded mr-1">
                                          {entry.config &&
                                          (entry.config.memory ||
                                            entry.config.storage)
                                            ? `${formatMemoryCode(
                                                entry.config.memory,
                                                locale
                                              )} + ${formatStorageCode(
                                                entry.config.storage,
                                                locale,
                                                false
                                              )}`
                                            : entry.config?.display ||
                                              entry.configKey}
                                        </span>
                                      </div>
                                    )}
                                    <p className="text-cyber-muted mt-1 text-xs">
                                      {new Date(entry.timestamp).toLocaleString(
                                        'zh-CN',
                                        {
                                          year: 'numeric',
                                          month: '2-digit',
                                          day: '2-digit',
                                          hour: '2-digit',
                                          minute: '2-digit',
                                          second: '2-digit',
                                        }
                                      )}
                                    </p>
                                  </div>
                                </div>
                                );
                              })}
                            </div>
                          ) : (
                            <p className="text-xs text-cyber-muted text-center py-4">
                              暂无历史记录
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          );
        })()}
      </div>

      <QuickMonitorDialog
        open={Boolean(editingSub)}
        onOpenChange={(open) => {
          if (!open) setEditingSub(null);
        }}
        planCode={editingSub?.planCode || ''}
        serverName={editingSub?.serverName}
        existingSubscription={editingSub?.subscription}
        promotions={promotions}
        onSuccess={() => {
          loadSubscriptions(true);
          loadMonitorStatus();
        }}
      />
    </div>
  );
};

export default MonitorPage;
