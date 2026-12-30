import { useState, useEffect, useCallback, useMemo } from "react";
import { motion } from "framer-motion";
import { api } from "@/utils/apiClient";
import { useAPI } from "@/context/APIContext";
import { useLocale } from "@/context/LocaleContext";
import { toast } from "sonner";
import {
  Bot,
  Shield,
  ShieldAlert,
  ShieldCheck,
  KeyRound,
  Copy,
  RefreshCw,
  Trash2,
  Eye,
  EyeOff,
  Save,
  Terminal,
  Lock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Activity,
  Users,
  Code2,
  Search,
  Layers,
  Sparkles,
} from "lucide-react";

interface MCPScopes {
  read: boolean;
  procurement: boolean;
  operations: boolean;
}

interface MCPSettings {
  enabled: boolean;
  hasToken: boolean;
  maskedToken: string;
  revealedToken?: string;
  tokenRotatedAt: string | null;
  scopes: MCPScopes;
  totpEnabled?: boolean;
  operationsLockedByTotp?: boolean;
  allowedAccountIds: string[];
  allowAllAccounts: boolean;
  hourlyOrderLimit: number;
  notifyOnMutation: boolean;
  updatedAt: string | null;
}

interface AliasEntry {
  alias: string;
  category: "account" | "baremetal" | "vps" | "ip" | "order" | string;
  label?: string;
  hint?: string;
  accountAlias?: string;
  maskedReal?: string;
  realValue: string;
}

interface AuditEntry {
  id: string;
  timestamp: string;
  tool: string;
  scope: string;
  status: "success" | "allowed" | "blocked" | "error" | string;
  clientIp?: string;
  arguments?: Record<string, any>;
  summary?: string;
}

interface ToolCatalogItem {
  name: string;
  scope: "read" | "procurement" | "operations";
  titleKey: string;
  descKey: string;
  cliEquivalent: string;
}

const TOOL_CATALOG: ToolCatalogItem[] = [
  // L1 Read-Only (12 tools)
  {
    name: "profile_list",
    scope: "read",
    titleKey: "mcp.tool.profile_list.title",
    descKey: "mcp.tool.profile_list.desc",
    cliEquivalent: "ovhcloud account info",
  },
  {
    name: "catalog_availability",
    scope: "read",
    titleKey: "mcp.tool.catalog_availability.title",
    descKey: "mcp.tool.catalog_availability.desc",
    cliEquivalent: "ovhcloud baremetal availability <planCode>",
  },
  {
    name: "catalog_promotions",
    scope: "read",
    titleKey: "mcp.tool.catalog_promotions.title",
    descKey: "mcp.tool.catalog_promotions.desc",
    cliEquivalent: "ovh-nexus catalog promotions",
  },
  {
    name: "catalog_sku_changes",
    scope: "read",
    titleKey: "mcp.tool.catalog_sku_changes.title",
    descKey: "mcp.tool.catalog_sku_changes.desc",
    cliEquivalent: "ovh-nexus sku changes",
  },
  {
    name: "baremetal_list",
    scope: "read",
    titleKey: "mcp.tool.baremetal_list.title",
    descKey: "mcp.tool.baremetal_list.desc",
    cliEquivalent: "ovhcloud baremetal list",
  },
  {
    name: "baremetal_get",
    scope: "read",
    titleKey: "mcp.tool.baremetal_get.title",
    descKey: "mcp.tool.baremetal_get.desc",
    cliEquivalent: "ovhcloud baremetal get <bm-xx>",
  },
  {
    name: "baremetal_firewall_get",
    scope: "read",
    titleKey: "mcp.tool.baremetal_firewall_get.title",
    descKey: "mcp.tool.baremetal_firewall_get.desc",
    cliEquivalent: "ovhcloud ip firewall get <bm-xx>",
  },
  {
    name: "vps_list",
    scope: "read",
    titleKey: "mcp.tool.vps_list.title",
    descKey: "mcp.tool.vps_list.desc",
    cliEquivalent: "ovhcloud vps list",
  },
  {
    name: "order_list",
    scope: "read",
    titleKey: "mcp.tool.order_list.title",
    descKey: "mcp.tool.order_list.desc",
    cliEquivalent: "ovhcloud billing order list",
  },
  {
    name: "order_follow_up",
    scope: "read",
    titleKey: "mcp.tool.order_follow_up.title",
    descKey: "mcp.tool.order_follow_up.desc",
    cliEquivalent: "ovhcloud billing order follow-up <ord-xx>",
  },
  {
    name: "service_renewals",
    scope: "read",
    titleKey: "mcp.tool.service_renewals.title",
    descKey: "mcp.tool.service_renewals.desc",
    cliEquivalent: "ovhcloud billing service list",
  },
  {
    name: "procurement_status",
    scope: "read",
    titleKey: "mcp.tool.procurement_status.title",
    descKey: "mcp.tool.procurement_status.desc",
    cliEquivalent: "ovh-nexus status",
  },
  // L2 Unpaid Procurement (5 tools)
  {
    name: "order_quote",
    scope: "procurement",
    titleKey: "mcp.tool.order_quote.title",
    descKey: "mcp.tool.order_quote.desc",
    cliEquivalent: "ovhcloud baremetal order quote",
  },
  {
    name: "order_create_unpaid",
    scope: "procurement",
    titleKey: "mcp.tool.order_create_unpaid.title",
    descKey: "mcp.tool.order_create_unpaid.desc",
    cliEquivalent: "ovhcloud baremetal order create --no-autopay",
  },
  {
    name: "queue_add",
    scope: "procurement",
    titleKey: "mcp.tool.queue_add.title",
    descKey: "mcp.tool.queue_add.desc",
    cliEquivalent: "ovh-nexus queue add --no-autopay",
  },
  {
    name: "queue_manage",
    scope: "procurement",
    titleKey: "mcp.tool.queue_manage.title",
    descKey: "mcp.tool.queue_manage.desc",
    cliEquivalent: "ovh-nexus queue pause|resume|delete <id>",
  },
  {
    name: "stock_subscription_manage",
    scope: "procurement",
    titleKey: "mcp.tool.stock_subscription_manage.title",
    descKey: "mcp.tool.stock_subscription_manage.desc",
    cliEquivalent: "ovh-nexus monitor add|remove <planCode>",
  },
  // L3 Reversible Operations (4 tools)
  {
    name: "baremetal_reboot",
    scope: "operations",
    titleKey: "mcp.tool.baremetal_reboot.title",
    descKey: "mcp.tool.baremetal_reboot.desc",
    cliEquivalent: "ovhcloud baremetal reboot <bm-xx>",
  },
  {
    name: "vps_reboot",
    scope: "operations",
    titleKey: "mcp.tool.vps_reboot.title",
    descKey: "mcp.tool.vps_reboot.desc",
    cliEquivalent: "ovhcloud vps reboot <vps-xx>",
  },
  {
    name: "baremetal_ipmi_reset",
    scope: "operations",
    titleKey: "mcp.tool.baremetal_ipmi_reset.title",
    descKey: "mcp.tool.baremetal_ipmi_reset.desc",
    cliEquivalent: "ovhcloud baremetal ipmi reset <bm-xx>",
  },
  {
    name: "baremetal_firewall_update",
    scope: "operations",
    titleKey: "mcp.tool.baremetal_firewall_update.title",
    descKey: "mcp.tool.baremetal_firewall_update.desc",
    cliEquivalent: "ovhcloud ip firewall update <bm-xx>",
  },
];

const CATEGORY_LABELS: Record<string, { labelKey: string; color: string }> = {
  account: {
    labelKey: "mcp.category.account",
    color: "bg-indigo-500/10 text-indigo-500 border-indigo-500/25",
  },
  baremetal: {
    labelKey: "mcp.category.baremetal",
    color: "bg-cyber-accent/10 text-cyber-accent border-cyber-accent/25",
  },
  vps: {
    labelKey: "mcp.category.vps",
    color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/25",
  },
  ip: {
    labelKey: "mcp.category.ip",
    color: "bg-amber-500/10 text-amber-500 border-amber-500/25",
  },
  order: {
    labelKey: "mcp.category.order",
    color: "bg-purple-500/10 text-purple-500 border-purple-500/25",
  },
};

const MCPGatewayPage = () => {
  const { accounts } = useAPI();
  const { t } = useLocale();

  const [activeTab, setActiveTab] = useState<
    "config" | "aliases" | "audit" | "tools"
  >("config");
  const [clientSnippetTab, setClientSnippetTab] = useState<
    "claude-cli" | "claude-desktop" | "antigravity" | "curl"
  >("claude-cli");
  const [jsonSnippetMode, setJsonSnippetMode] = useState<"entry-only" | "full">(
    "entry-only"
  );

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isRotating, setIsRotating] = useState(false);
  const [showToken, setShowToken] = useState(false);
  const [freshToken, setFreshToken] = useState<string>("");

  const [settings, setSettings] = useState<MCPSettings>({
    enabled: false,
    hasToken: false,
    maskedToken: "",
    tokenRotatedAt: null,
    scopes: {
      read: true,
      procurement: false,
      operations: false,
    },
    allowedAccountIds: [],
    allowAllAccounts: true,
    hourlyOrderLimit: 5,
    notifyOnMutation: true,
    updatedAt: null,
  });

  // Aliases state
  const [aliases, setAliases] = useState<AliasEntry[]>([]);
  const [aliasCategoryFilter, setAliasCategoryFilter] = useState<string>("all");
  const [aliasSearch, setAliasSearch] = useState<string>("");
  const [revealedAliases, setRevealedAliases] = useState<
    Record<string, boolean>
  >({});
  const [isLoadingAliases, setIsLoadingAliases] = useState(false);

  // Audit state
  const [auditLogs, setAuditLogs] = useState<AuditEntry[]>([]);
  const [isLoadingAudit, setIsLoadingAudit] = useState(false);

  const mcpEndpointUrl = useMemo(() => {
    if (typeof window === "undefined") return "http://localhost:5000/api/mcp";
    return `${window.location.origin}/api/mcp`;
  }, []);

  const fetchSettings = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get("/mcp/settings");
      const data = res.data?.data || res.data;
      if (data) {
        setSettings(data);
        if (data.revealedToken) {
          setFreshToken(data.revealedToken);
          setShowToken(true);
        }
      }
    } catch (err: any) {
      toast.error(
        err?.response?.data?.error || t("mcp.toast.loadSettingsErr")
      );
    } finally {
      setIsLoading(false);
    }
  }, [t]);

  const fetchAliases = useCallback(async () => {
    setIsLoadingAliases(true);
    try {
      const res = await api.get("/mcp/aliases");
      const list = res.data?.data ?? res.data?.items ?? [];
      setAliases(Array.isArray(list) ? list : []);
    } catch {
      toast.error(t("mcp.toast.loadAliasesErr"));
    } finally {
      setIsLoadingAliases(false);
    }
  }, [t]);

  const fetchAuditLogs = useCallback(async () => {
    setIsLoadingAudit(true);
    try {
      const res = await api.get("/mcp/audit?limit=100");
      const list = res.data?.data ?? res.data?.items ?? [];
      setAuditLogs(Array.isArray(list) ? list : []);
    } catch {
      toast.error(t("mcp.toast.loadAuditErr"));
    } finally {
      setIsLoadingAudit(false);
    }
  }, [t]);

  useEffect(() => {
    fetchSettings();
    fetchAliases();
    fetchAuditLogs();
  }, [fetchSettings, fetchAliases, fetchAuditLogs]);

  const handleSaveSettings = async (override?: Partial<MCPSettings>) => {
    setIsSaving(true);
    try {
      const payload = {
        enabled: override?.enabled ?? settings.enabled,
        scopes: override?.scopes ?? settings.scopes,
        allowAllAccounts:
          override?.allowAllAccounts ?? settings.allowAllAccounts,
        allowedAccountIds:
          override?.allowedAccountIds ?? settings.allowedAccountIds,
        hourlyOrderLimit:
          override?.hourlyOrderLimit ?? settings.hourlyOrderLimit,
        notifyOnMutation:
          override?.notifyOnMutation ?? settings.notifyOnMutation,
      };
      const res = await api.put("/mcp/settings", payload);
      const data = res.data?.data || res.data;
      if (data) {
        setSettings(data);
        if (data.revealedToken) {
          setFreshToken(data.revealedToken);
          setShowToken(true);
          toast.success(t("mcp.toast.enabledWithToken"));
          return;
        }
      }
      toast.success(t("mcp.toast.saved"));
    } catch (err: any) {
      toast.error(err?.response?.data?.error || t("mcp.toast.saveErr"));
    } finally {
      setIsSaving(false);
    }
  };

  const handleRotateToken = async () => {
    setIsRotating(true);
    try {
      const res = await api.post("/mcp/token/rotate");
      const data = res.data?.data || res.data;
      if (data) {
        setSettings(data);
        if (data.revealedToken) {
          setFreshToken(data.revealedToken);
          setShowToken(true);
        }
      }
      toast.success(t("mcp.toast.rotated"));
    } catch (err: any) {
      toast.error(err?.response?.data?.error || t("mcp.toast.rotateErr"));
    } finally {
      setIsRotating(false);
    }
  };

  const handleRevokeToken = async () => {
    if (!window.confirm(t("mcp.confirm.revokeToken"))) {
      return;
    }
    try {
      const res = await api.post("/mcp/token/revoke");
      const data = res.data?.data || res.data;
      if (data) {
        setSettings(data);
        setFreshToken("");
        setShowToken(false);
      }
      toast.success(t("mcp.toast.revoked"));
    } catch {
      toast.error(t("mcp.toast.revokeErr"));
    }
  };

  const handleClearAliases = async () => {
    if (!window.confirm(t("mcp.confirm.clearAliases"))) {
      return;
    }
    try {
      await api.delete("/mcp/aliases");
      setAliases([]);
      toast.success(t("mcp.toast.aliasesCleared"));
    } catch {
      toast.error(t("mcp.toast.aliasesClearErr"));
    }
  };

  const handleClearAudit = async () => {
    if (!window.confirm(t("mcp.confirm.clearAudit"))) {
      return;
    }
    try {
      await api.delete("/mcp/audit");
      setAuditLogs([]);
      toast.success(t("mcp.toast.auditCleared"));
    } catch {
      toast.error(t("mcp.toast.auditClearErr"));
    }
  };

  const copyToClipboard = async (text: string, label: string) => {
    if (!text) {
      toast.error(t("mcp.toast.copyEmpty"));
      return;
    }
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(text);
      toast.success(t("mcp.toast.copied", { label }));
    } catch {
      toast.error(t("mcp.toast.copyFailed", { label }));
    }
  };

  const toggleAccountWhitelist = (accountId: string) => {
    const exists = settings.allowedAccountIds.includes(accountId);
    const updated = exists
      ? settings.allowedAccountIds.filter((id) => id !== accountId)
      : [...settings.allowedAccountIds, accountId];
    setSettings((prev) => ({
      ...prev,
      allowedAccountIds: updated,
    }));
  };

  const filteredAliases = useMemo(() => {
    return aliases.filter((item) => {
      if (
        aliasCategoryFilter !== "all" &&
        item.category !== aliasCategoryFilter
      ) {
        return false;
      }
      if (!aliasSearch.trim()) return true;
      const q = aliasSearch.trim().toLowerCase();
      return (
        item.alias.toLowerCase().includes(q) ||
        (item.label || "").toLowerCase().includes(q) ||
        (item.hint || "").toLowerCase().includes(q) ||
        item.realValue.toLowerCase().includes(q)
      );
    });
  }, [aliases, aliasCategoryFilter, aliasSearch]);

  const tokenDisplay = freshToken || "<YOUR_MCP_TOKEN>";

  const snippetContent = useMemo(() => {
    if (clientSnippetTab === "claude-cli") {
      return `claude mcp add --transport http ovh-nexus "${mcpEndpointUrl}" \\
  --header "Authorization: Bearer ${tokenDisplay}"`;
    }
    if (clientSnippetTab === "claude-desktop") {
      const serverEntry = {
        url: mcpEndpointUrl,
        headers: {
          Authorization: `Bearer ${tokenDisplay}`,
        },
      };
      if (jsonSnippetMode === "entry-only") {
        return `"ovh-nexus": ${JSON.stringify(serverEntry, null, 2)}`;
      }
      return JSON.stringify(
        {
          mcpServers: {
            "ovh-nexus": serverEntry,
          },
        },
        null,
        2
      );
    }
    if (clientSnippetTab === "antigravity") {
      const serverEntry = {
        serverUrl: mcpEndpointUrl,
        headers: {
          Authorization: `Bearer ${tokenDisplay}`,
        },
      };
      if (jsonSnippetMode === "entry-only") {
        return `"ovh-nexus": ${JSON.stringify(serverEntry, null, 2)}`;
      }
      return JSON.stringify(
        {
          mcpServers: {
            "ovh-nexus": serverEntry,
          },
        },
        null,
        2
      );
    }
    return `curl -sS -X POST "${mcpEndpointUrl}" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer ${tokenDisplay}" \\
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'`;
  }, [clientSnippetTab, jsonSnippetMode, mcpEndpointUrl, tokenDisplay]);

  return (
    <div className="space-y-6 pb-10">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-cyber-accent/10 border border-cyber-accent/30 text-cyber-accent">
              <Bot size={22} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight text-cyber-text">
                  {t("mcp.page.title")}
                </h1>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-cyber-accent/10 text-cyber-accent border border-cyber-accent/25 whitespace-nowrap">
                  Streamable HTTP · JSON-RPC 2.0
                </span>
              </div>
              <p className="text-xs text-cyber-muted mt-0.5">
                {t("mcp.page.subtitle")}
              </p>
            </div>
          </div>
        </div>

        {/* Master Switch & Save */}
        <div className="flex flex-wrap items-center gap-3">
          <div
            className={`flex flex-wrap items-center gap-2.5 px-3.5 py-2 rounded-lg border transition-colors ${
              settings.enabled
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-500"
                : "bg-cyber-surface border-cyber-grid text-cyber-muted"
            }`}
          >
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                settings.enabled ? "bg-emerald-500 animate-pulse" : "bg-cyber-muted"
              }`}
            />
            <span className="text-xs font-semibold">
              {settings.enabled ? t("mcp.status.enabled") : t("mcp.status.disabled")}
            </span>
            <button
              type="button"
              onClick={() => {
                const nextEnabled = !settings.enabled;
                setSettings((prev) => ({ ...prev, enabled: nextEnabled }));
                handleSaveSettings({ enabled: nextEnabled });
              }}
              disabled={isSaving || isLoading}
              className={`ml-1 px-2.5 py-1 rounded text-xs font-semibold transition-colors ${
                settings.enabled
                  ? "bg-red-500/15 text-red-400 hover:bg-red-500/25 border border-red-500/30"
                  : "bg-cyber-accent text-white hover:bg-cyber-accent/90"
              }`}
            >
              {settings.enabled ? t("mcp.action.disable") : t("mcp.action.enable")}
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleSaveSettings()}
            disabled={isSaving || isLoading}
            className="cyber-button flex items-center gap-1.5 px-4 py-2 text-xs font-semibold"
          >
            <Save size={14} />
            <span>{isSaving ? t("mcp.action.saving") : t("mcp.action.save")}</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-cyber-grid pb-2">
        {[
          {
            id: "config" as const,
            label: t("mcp.tab.config"),
            icon: Shield,
          },
          {
            id: "aliases" as const,
            label: t("mcp.tab.aliases", { count: aliases.length }),
            icon: Layers,
          },
          {
            id: "audit" as const,
            label: t("mcp.tab.audit", { count: auditLogs.length }),
            icon: Activity,
          },
          {
            id: "tools" as const,
            label: t("mcp.tab.tools", { count: TOOL_CATALOG.length }),
            icon: Terminal,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold transition-colors ${
                active
                  ? "bg-cyber-accent text-white shadow-sm"
                  : "bg-cyber-surface text-cyber-muted hover:text-cyber-text border border-cyber-grid"
              }`}
            >
              <Icon size={14} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: CONFIG & SANDBOX */}
      {activeTab === "config" && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          {/* Left Column: Token + Permission Tiers */}
          <div className="lg:col-span-7 space-y-6">
            {/* Endpoint & Dedicated Token Card */}
            <div className="cyber-panel p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <KeyRound size={18} className="text-cyber-accent" />
                  <h2 className="text-base font-bold text-cyber-text">
                    {t("mcp.token.cardTitle")}
                  </h2>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded bg-cyber-grid/60 text-cyber-muted">
                  {t("mcp.token.isolatedBadge")}
                </span>
              </div>

              <p className="text-xs text-cyber-muted leading-relaxed">
                {t("mcp.token.descPrefix")}
                <code className="text-cyber-accent">nxs_mcp_</code>
                {t("mcp.token.descSuffix")}
              </p>

              {/* Endpoint URL */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-cyber-muted">
                  {t("mcp.token.endpointLabel")}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={mcpEndpointUrl}
                    className="cyber-input flex-1 font-mono text-xs bg-cyber-bg/70"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      copyToClipboard(mcpEndpointUrl, t("mcp.token.endpointCopyName"))
                    }
                    className="px-3 py-2 rounded border border-cyber-grid bg-cyber-surface hover:bg-cyber-grid/50 text-xs font-medium flex items-center gap-1.5"
                  >
                    <Copy size={13} />
                    <span>{t("mcp.token.copyUrl")}</span>
                  </button>
                </div>
              </div>

              {/* Bearer Token */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-cyber-muted">
                    {t("mcp.token.bearerLabel")}
                  </label>
                  {settings.tokenRotatedAt && (
                    <span className="text-[11px] text-cyber-muted">
                      {t("mcp.token.lastIssued", {
                        time: new Date(settings.tokenRotatedAt).toLocaleString(),
                      })}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative flex-1 min-w-[240px]">
                    <input
                      type={showToken && freshToken ? "text" : "password"}
                      readOnly
                      value={
                        freshToken
                          ? freshToken
                          : settings.hasToken
                          ? settings.maskedToken
                          : t("mcp.token.notGenerated")
                      }
                      className="cyber-input w-full pr-9 font-mono text-xs bg-cyber-bg/70"
                    />
                    {freshToken && (
                      <button
                        type="button"
                        onClick={() => setShowToken((v) => !v)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-cyber-muted hover:text-cyber-text"
                        title={showToken ? t("mcp.token.hide") : t("mcp.token.show")}
                      >
                        {showToken ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                    )}
                  </div>

                  {freshToken && (
                    <button
                      type="button"
                      onClick={() =>
                        copyToClipboard(freshToken, "MCP Bearer Token")
                      }
                      className="px-3 py-2 rounded border border-cyber-grid bg-cyber-surface hover:bg-cyber-grid/50 text-xs font-medium flex items-center gap-1.5"
                    >
                      <Copy size={13} />
                      <span>{t("mcp.token.copyBtn")}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={isRotating}
                    onClick={handleRotateToken}
                    className="px-3 py-2 rounded bg-cyber-accent/15 text-cyber-accent border border-cyber-accent/30 hover:bg-cyber-accent/25 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <RefreshCw
                      size={13}
                      className={isRotating ? "animate-spin" : ""}
                    />
                    <span>
                      {settings.hasToken
                        ? t("mcp.token.rotateBtn")
                        : t("mcp.token.generateBtn")}
                    </span>
                  </button>

                  {settings.hasToken && (
                    <button
                      type="button"
                      onClick={handleRevokeToken}
                      className="px-3 py-2 rounded bg-red-500/10 text-red-400 border border-red-500/25 hover:bg-red-500/20 text-xs font-medium flex items-center gap-1.5"
                    >
                      <Trash2 size={13} />
                      <span>{t("mcp.token.revokeBtn")}</span>
                    </button>
                  )}
                </div>
                {settings.hasToken && !freshToken && (
                  <p className="text-[11px] text-cyber-muted">
                    {t("mcp.token.maskedHint", { masked: settings.maskedToken })}
                  </p>
                )}
              </div>
            </div>

            {/* L1 - L4 Permission Tiers Card */}
            <div className="cyber-panel p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={18} className="text-cyber-accent" />
                  <h2 className="text-base font-bold text-cyber-text">
                    {t("mcp.tiers.title")}
                  </h2>
                </div>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 border border-emerald-500/25">
                  {t("mcp.tiers.shieldBadge")}
                </span>
              </div>

              <div className="space-y-3">
                {/* L1 Read-Only */}
                <div className="p-3.5 rounded-lg border border-cyber-grid bg-cyber-bg/40 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-sky-500/15 text-sky-400 border border-sky-500/30">
                        {t("mcp.tiers.l1Badge")}
                      </span>
                      <span className="text-sm font-semibold text-cyber-text">
                        {t("mcp.tiers.l1Title")}
                      </span>
                    </div>
                    <p className="text-xs text-cyber-muted leading-relaxed">
                      {t("mcp.tiers.l1Desc")}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.scopes.read}
                    onChange={(e) =>
                      setSettings((prev) => ({
                        ...prev,
                        scopes: { ...prev.scopes, read: e.target.checked },
                      }))
                    }
                    className="mt-1 h-4 w-4 accent-cyber-accent cursor-pointer"
                  />
                </div>

                {/* L2 Procurement (Unpaid Only) */}
                <div className="p-3.5 rounded-lg border border-amber-500/30 bg-amber-500/5 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                          {t("mcp.tiers.l2Badge")}
                        </span>
                        <span className="text-sm font-semibold text-cyber-text">
                          {t("mcp.tiers.l2Title")}
                        </span>
                      </div>
                      <p className="text-xs text-cyber-muted leading-relaxed">
                        {t("mcp.tiers.l2DescPrefix")}
                        <code className="text-amber-400">order_quote</code>
                        {t("mcp.tiers.l2DescMid1")}
                        <code className="text-amber-400">quote_id</code>
                        {t("mcp.tiers.l2DescMid2")}
                        <code className="text-amber-400">order_create_unpaid</code>
                        {t("mcp.tiers.l2DescMid3")}
                        <code className="text-emerald-400 font-semibold">
                          auto_pay = false
                        </code>
                        {t("mcp.tiers.l2DescMid4")}
                        <code className="text-emerald-400">1</code>
                        {t("mcp.tiers.l2DescSuffix")}
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.scopes.procurement}
                      onChange={(e) =>
                        setSettings((prev) => ({
                          ...prev,
                          scopes: {
                            ...prev.scopes,
                            procurement: e.target.checked,
                          },
                        }))
                      }
                      className="mt-1 h-4 w-4 accent-cyber-accent cursor-pointer"
                    />
                  </div>

                  {/* L2 Rate Limit & Notification */}
                  <div className="pt-2 border-t border-amber-500/20 flex flex-wrap items-center justify-between gap-4 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-cyber-muted font-medium">
                        {t("mcp.tiers.hourlyLimitLabel")}
                      </span>
                      <input
                        type="number"
                        min={1}
                        max={20}
                        value={settings.hourlyOrderLimit}
                        onChange={(e) =>
                          setSettings((prev) => ({
                            ...prev,
                            hourlyOrderLimit: Math.max(
                              1,
                              Math.min(20, Number(e.target.value) || 5)
                            ),
                          }))
                        }
                        className="cyber-input w-20 py-1 px-2 text-center font-mono text-xs"
                      />
                      <span className="text-cyber-muted">
                        {t("mcp.tiers.hourlyLimitUnit")}
                      </span>
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={settings.notifyOnMutation}
                        onChange={(e) =>
                          setSettings((prev) => ({
                            ...prev,
                            notifyOnMutation: e.target.checked,
                          }))
                        }
                        className="h-3.5 w-3.5 accent-cyber-accent"
                      />
                      <span className="text-cyber-text font-medium">
                        {t("mcp.tiers.notifyMutation")}
                      </span>
                    </label>
                  </div>
                </div>

                {/* L3 Reversible Operations */}
                <div className="p-3.5 rounded-lg border border-cyber-grid bg-cyber-bg/40 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-purple-500/15 text-purple-400 border border-purple-500/30">
                        {t("mcp.tiers.l3Badge")}
                      </span>
                      <span className="text-sm font-semibold text-cyber-text">
                        {t("mcp.tiers.l3Title")}
                      </span>
                      {settings.operationsLockedByTotp && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center gap-1">
                          <Lock size={11} />
                          {t("mcp.tiers.l3LockedBadge")}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-cyber-muted leading-relaxed">
                      {t("mcp.tiers.l3Desc")}
                      {settings.operationsLockedByTotp && (
                        <span className="text-amber-400 ml-1">
                          {t("mcp.tiers.l3LockedDesc")}
                        </span>
                      )}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    disabled={!!settings.operationsLockedByTotp}
                    checked={
                      settings.operationsLockedByTotp
                        ? false
                        : settings.scopes.operations
                    }
                    onChange={(e) =>
                      setSettings((prev) => ({
                        ...prev,
                        scopes: {
                          ...prev.scopes,
                          operations: e.target.checked,
                        },
                      }))
                    }
                    className="mt-1 h-4 w-4 accent-cyber-accent cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  />
                </div>

                {/* L4 Permanently Blocked Redlines */}
                <div className="p-3.5 rounded-lg border border-red-500/35 bg-red-500/5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/35 flex items-center gap-1">
                        <Lock size={11} />
                        {t("mcp.tiers.l4Badge")}
                      </span>
                      <span className="text-sm font-semibold text-red-400">
                        {t("mcp.tiers.l4Title")}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-red-400/90">
                      HARDCODED BLOCK
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-cyber-muted pt-1">
                    <div className="flex items-center gap-1.5">
                      <XCircle size={13} className="text-red-400 shrink-0" />
                      <span>
                        {t("mcp.tiers.l4Rule1Prefix")}
                        <code>autoPay=false</code>
                        {t("mcp.tiers.l4Rule1Suffix")}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <XCircle size={13} className="text-red-400 shrink-0" />
                      <span>{t("mcp.tiers.l4Rule2")}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <XCircle size={13} className="text-red-400 shrink-0" />
                      <span>{t("mcp.tiers.l4Rule3")}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <XCircle size={13} className="text-red-400 shrink-0" />
                      <span>{t("mcp.tiers.l4Rule4")}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Multi-Account Whitelist & Client Snippets */}
          <div className="lg:col-span-5 space-y-6">
            {/* Multi-Account Visibility Whitelist */}
            <div className="cyber-panel p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users size={18} className="text-cyber-accent" />
                  <h2 className="text-base font-bold text-cyber-text">
                    {t("mcp.accounts.title")}
                  </h2>
                </div>
                <label className="flex items-center gap-2 text-xs cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={settings.allowAllAccounts}
                    onChange={(e) =>
                      setSettings((prev) => ({
                        ...prev,
                        allowAllAccounts: e.target.checked,
                      }))
                    }
                    className="h-3.5 w-3.5 accent-cyber-accent"
                  />
                  <span className="text-cyber-text font-medium">
                    {t("mcp.accounts.allowAll")}
                  </span>
                </label>
              </div>

              <p className="text-xs text-cyber-muted leading-relaxed">
                {t("mcp.accounts.desc")}
              </p>

              {accounts.length === 0 ? (
                <div className="p-3 rounded border border-cyber-grid bg-cyber-bg/40 text-xs text-cyber-muted">
                  {t("mcp.accounts.singleDefault")}
                </div>
              ) : (
                <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                  {accounts.map((acc: any, idx: number) => {
                    const checked =
                      settings.allowAllAccounts ||
                      settings.allowedAccountIds.includes(acc.id);
                    return (
                      <label
                        key={acc.id}
                        className={`flex items-center justify-between p-2.5 rounded-md border text-xs transition-colors cursor-pointer ${
                          checked
                            ? "border-cyber-accent/40 bg-cyber-accent/5"
                            : "border-cyber-grid bg-cyber-bg/30 opacity-60"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            disabled={settings.allowAllAccounts}
                            checked={checked}
                            onChange={() => toggleAccountWhitelist(acc.id)}
                            className="h-3.5 w-3.5 accent-cyber-accent"
                          />
                          <div>
                            <div className="font-semibold text-cyber-text flex items-center gap-1.5">
                              <span>{acc.alias || acc.name || acc.id}</span>
                              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-cyber-grid/60 text-cyber-muted">
                                acct-{String(idx + 1).padStart(2, "0")}
                              </span>
                            </div>
                            <div className="text-[11px] text-cyber-muted">
                              {t("mcp.accounts.meta", {
                                endpoint: acc.endpoint || "ovh-eu",
                                zone: acc.zone || "IE",
                              })}
                            </div>
                          </div>
                        </div>
                        <span className="text-[11px] font-medium text-cyber-accent">
                          {checked ? t("mcp.accounts.visible") : t("mcp.accounts.isolated")}
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Client Configuration Generator */}
            <div className="cyber-panel p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Code2 size={18} className="text-cyber-accent" />
                  <h2 className="text-base font-bold text-cyber-text">
                    {t("mcp.snippet.title")}
                  </h2>
                </div>
                <Sparkles size={15} className="text-cyber-accent" />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: "claude-cli" as const, label: "Claude Code CLI" },
                  {
                    id: "claude-desktop" as const,
                    label: "Claude Desktop / Cursor",
                  },
                  {
                    id: "antigravity" as const,
                    label: "Antigravity / Windsurf",
                  },
                  { id: "curl" as const, label: t("mcp.snippet.curlTab") },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setClientSnippetTab(item.id)}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                      clientSnippetTab === item.id
                        ? "bg-cyber-accent text-white"
                        : "bg-cyber-bg/60 text-cyber-muted hover:text-cyber-text border border-cyber-grid"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {(clientSnippetTab === "claude-desktop" ||
                clientSnippetTab === "antigravity") && (
                <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-md bg-cyber-bg/60 border border-cyber-grid">
                  <button
                    type="button"
                    onClick={() => setJsonSnippetMode("entry-only")}
                    className={`flex-1 px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                      jsonSnippetMode === "entry-only"
                        ? "bg-cyber-accent/20 text-cyber-accent border border-cyber-accent/40"
                        : "text-cyber-muted hover:text-cyber-text"
                    }`}
                  >
                    {t("mcp.snippet.modeEntryOnly")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setJsonSnippetMode("full")}
                    className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                      jsonSnippetMode === "full"
                        ? "bg-cyber-accent/20 text-cyber-accent border border-cyber-accent/40"
                        : "text-cyber-muted hover:text-cyber-text"
                    }`}
                  >
                    {t("mcp.snippet.modeFullFile")}
                  </button>
                </div>
              )}

              <div className="relative">
                <pre className="p-3.5 rounded-lg bg-cyber-bg border border-cyber-grid font-mono text-[11px] text-cyber-text overflow-x-auto leading-relaxed">
                  {snippetContent}
                </pre>
                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(snippetContent, t("mcp.snippet.copyLabel"))
                  }
                  className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded bg-cyber-surface/90 hover:bg-cyber-grid border border-cyber-grid text-[11px] font-medium flex items-center gap-1"
                >
                  <Copy size={12} />
                  <span>{t("mcp.snippet.copyCode")}</span>
                </button>
              </div>

              {(clientSnippetTab === "claude-desktop" ||
                clientSnippetTab === "antigravity") && (
                <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-300 leading-relaxed flex items-start gap-2">
                  <AlertTriangle
                    size={14}
                    className="text-amber-400 shrink-0 mt-0.5"
                  />
                  <span>{t("mcp.snippet.mergeHint")}</span>
                </div>
              )}

              <div className="p-3 rounded-lg bg-cyber-accent/5 border border-cyber-accent/20 text-[11px] text-cyber-muted space-y-1">
                <div className="font-semibold text-cyber-text">
                  {t("mcp.snippet.examplesTitle")}
                </div>
                <div>{t("mcp.snippet.example1")}</div>
                <div>
                  {t("mcp.snippet.example2Prefix")}
                  <code>24ska01</code>
                  {t("mcp.snippet.example2Suffix")}
                </div>
                <div>{t("mcp.snippet.example3")}</div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 2: PRIVACY ALIAS REFERENCE TABLE */}
      {activeTab === "aliases" && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="cyber-panel p-5 space-y-4"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-cyber-text">
                {t("mcp.aliases.title")}
              </h2>
              <p className="text-xs text-cyber-muted mt-0.5">
                {t("mcp.aliases.descPrefix")}
                <code>bm-01</code>
                {t("mcp.aliases.descMid1")}
                <code>ord-01</code>
                {t("mcp.aliases.descMid2")}
                <code>*.*.*.42</code>
                {t("mcp.aliases.descSuffix")}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={fetchAliases}
                disabled={isLoadingAliases}
                className="px-3 py-1.5 rounded border border-cyber-grid bg-cyber-surface hover:bg-cyber-grid/50 text-xs font-medium flex items-center gap-1.5"
              >
                <RefreshCw
                  size={13}
                  className={isLoadingAliases ? "animate-spin" : ""}
                />
                <span>{t("mcp.aliases.refresh")}</span>
              </button>
              {aliases.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearAliases}
                  className="px-3 py-1.5 rounded border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 text-xs font-medium flex items-center gap-1.5"
                >
                  <Trash2 size={13} />
                  <span>{t("mcp.aliases.reset")}</span>
                </button>
              )}
            </div>
          </div>

          {/* Filter & Search Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "all", label: t("mcp.aliases.filterAll") },
                { id: "account", label: t("mcp.aliases.filterAccount") },
                { id: "baremetal", label: t("mcp.aliases.filterBaremetal") },
                { id: "vps", label: t("mcp.aliases.filterVps") },
                { id: "ip", label: t("mcp.aliases.filterIp") },
                { id: "order", label: t("mcp.aliases.filterOrder") },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setAliasCategoryFilter(cat.id)}
                  className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                    aliasCategoryFilter === cat.id
                      ? "bg-cyber-accent text-white"
                      : "bg-cyber-bg/60 text-cyber-muted hover:text-cyber-text border border-cyber-grid"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative min-w-[240px]">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted"
              />
              <input
                type="text"
                value={aliasSearch}
                onChange={(e) => setAliasSearch(e.target.value)}
                placeholder={t("mcp.aliases.searchPlaceholder")}
                className="cyber-input w-full pl-8 py-1.5 text-xs"
              />
            </div>
          </div>

          {/* Table */}
          {filteredAliases.length === 0 ? (
            <div className="py-12 text-center text-xs text-cyber-muted border border-dashed border-cyber-grid rounded-lg">
              {t("mcp.aliases.empty")}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-cyber-grid text-cyber-muted">
                    <th className="py-2.5 px-3 font-semibold">{t("mcp.aliases.colAlias")}</th>
                    <th className="py-2.5 px-3 font-semibold">{t("mcp.aliases.colCategory")}</th>
                    <th className="py-2.5 px-3 font-semibold">
                      {t("mcp.aliases.colHint")}
                    </th>
                    <th className="py-2.5 px-3 font-semibold">
                      {t("mcp.aliases.colReal")}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cyber-grid/60">
                  {filteredAliases.map((item) => {
                    const catMeta = CATEGORY_LABELS[item.category];
                    const catLabel = catMeta ? t(catMeta.labelKey) : item.category;
                    const catColor = catMeta ? catMeta.color : "bg-cyber-grid text-cyber-text";
                    const isRevealed = Boolean(revealedAliases[item.alias]);
                    const safeDisplay = [item.label, item.hint]
                      .filter(Boolean)
                      .join(" · ");
                    return (
                      <tr
                        key={item.alias}
                        className="hover:bg-cyber-grid/20 transition-colors"
                      >
                        <td className="py-2.5 px-3 font-mono font-bold text-cyber-accent">
                          {item.alias}
                        </td>
                        <td className="py-2.5 px-3">
                          <span
                            className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded border ${catColor}`}
                          >
                            {catLabel}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 font-mono text-cyber-text">
                          {safeDisplay || "—"}
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="flex items-center gap-2 font-mono">
                            <span
                              className={
                                isRevealed
                                  ? "text-cyber-text"
                                  : "text-cyber-muted select-none"
                              }
                            >
                              {isRevealed
                                ? item.realValue
                                : item.maskedReal || "••••••••••••••••"}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setRevealedAliases((prev) => ({
                                  ...prev,
                                  [item.alias]: !prev[item.alias],
                                }))
                              }
                              className="text-cyber-muted hover:text-cyber-text"
                              title={isRevealed ? t("mcp.aliases.hideReal") : t("mcp.aliases.showReal")}
                            >
                              {isRevealed ? (
                                <EyeOff size={13} />
                              ) : (
                                <Eye size={13} />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                copyToClipboard(
                                  item.realValue,
                                  t("mcp.aliases.copyRealLabel", { alias: item.alias })
                                )
                              }
                              className="text-cyber-muted hover:text-cyber-text"
                              title={t("mcp.aliases.copyRealTitle")}
                            >
                              <Copy size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      )}

      {/* TAB 3: MCP AUDIT LOGS */}
      {activeTab === "audit" && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="cyber-panel p-5 space-y-4"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-cyber-text">
                {t("mcp.audit.title")}
              </h2>
              <p className="text-xs text-cyber-muted mt-0.5">
                {t("mcp.audit.descPrefix")}
                <code>mcp.action</code>
                {t("mcp.audit.descSuffix")}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={fetchAuditLogs}
                disabled={isLoadingAudit}
                className="px-3 py-1.5 rounded border border-cyber-grid bg-cyber-surface hover:bg-cyber-grid/50 text-xs font-medium flex items-center gap-1.5"
              >
                <RefreshCw
                  size={13}
                  className={isLoadingAudit ? "animate-spin" : ""}
                />
                <span>{t("mcp.audit.refresh")}</span>
              </button>
              {auditLogs.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearAudit}
                  className="px-3 py-1.5 rounded border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 text-xs font-medium flex items-center gap-1.5"
                >
                  <Trash2 size={13} />
                  <span>{t("mcp.audit.clear")}</span>
                </button>
              )}
            </div>
          </div>

          {auditLogs.length === 0 ? (
            <div className="py-12 text-center text-xs text-cyber-muted border border-dashed border-cyber-grid rounded-lg">
              {t("mcp.audit.empty")}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-cyber-grid text-cyber-muted">
                    <th className="py-2.5 px-3 font-semibold">{t("mcp.audit.colTime")}</th>
                    <th className="py-2.5 px-3 font-semibold">{t("mcp.audit.colTool")}</th>
                    <th className="py-2.5 px-3 font-semibold">{t("mcp.audit.colScope")}</th>
                    <th className="py-2.5 px-3 font-semibold">{t("mcp.audit.colStatus")}</th>
                    <th className="py-2.5 px-3 font-semibold">{t("mcp.audit.colSummary")}</th>
                    <th className="py-2.5 px-3 font-semibold text-right">
                      {t("mcp.audit.colIp")}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cyber-grid/60">
                  {auditLogs.map((log) => {
                    const isAllowed =
                      log.status === "success" || log.status === "allowed";
                    const isBlocked = log.status === "blocked";
                    return (
                      <tr
                        key={log.id}
                        className="hover:bg-cyber-grid/20 transition-colors"
                      >
                        <td className="py-2.5 px-3 whitespace-nowrap text-cyber-muted font-mono">
                          {new Date(log.timestamp).toLocaleString()}
                        </td>
                        <td className="py-2.5 px-3 font-mono font-semibold text-cyber-text">
                          {log.tool}
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-cyber-grid/60 text-cyber-text">
                            {log.scope}
                          </span>
                        </td>
                        <td className="py-2.5 px-3">
                          {isAllowed ? (
                            <span className="inline-flex items-center gap-1 text-emerald-500 font-semibold">
                              <CheckCircle2 size={13} />
                              {t("mcp.audit.statusSuccess")}
                            </span>
                          ) : isBlocked ? (
                            <span className="inline-flex items-center gap-1 text-amber-400 font-semibold">
                              <ShieldAlert size={13} />
                              {t("mcp.audit.statusBlocked")}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-red-400 font-semibold">
                              <AlertTriangle size={13} />
                              {t("mcp.audit.statusError")}
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 max-w-md">
                          <div className="text-cyber-text truncate">
                            {log.summary || "—"}
                          </div>
                          {log.arguments &&
                            Object.keys(log.arguments).length > 0 && (
                              <div className="text-[11px] font-mono text-cyber-muted truncate">
                                args: {JSON.stringify(log.arguments)}
                              </div>
                            )}
                        </td>
                        <td className="py-2.5 px-3 text-right whitespace-nowrap font-mono text-cyber-muted">
                          {log.clientIp || "local"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      )}

      {/* TAB 4: TOOL CATALOG */}
      {activeTab === "tools" && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TOOL_CATALOG.map((tool) => {
              const scopeEnabled = settings.scopes[tool.scope];
              const scopeBadge =
                tool.scope === "read"
                  ? {
                      label: t("mcp.tools.scopeRead"),
                      cls: "bg-sky-500/15 text-sky-400 border-sky-500/30",
                    }
                  : tool.scope === "procurement"
                  ? {
                      label: t("mcp.tools.scopeProcurement"),
                      cls: "bg-amber-500/20 text-amber-400 border-amber-500/30",
                    }
                  : {
                      label: t("mcp.tools.scopeOperations"),
                      cls: "bg-purple-500/15 text-purple-400 border-purple-500/30",
                    };

              return (
                <div
                  key={tool.name}
                  className={`cyber-panel p-4 space-y-2 border transition-opacity ${
                    scopeEnabled ? "opacity-100" : "opacity-55"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                      <code className="text-xs font-bold text-cyber-accent bg-cyber-accent/10 px-2 py-0.5 rounded border border-cyber-accent/25">
                        {tool.name}
                      </code>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded border ${scopeBadge.cls}`}
                      >
                        {scopeBadge.label}
                      </span>
                    </div>
                    <span
                      className={`text-[11px] font-semibold ${
                        scopeEnabled ? "text-emerald-500" : "text-cyber-muted"
                      }`}
                    >
                      {scopeEnabled
                        ? t("mcp.tools.openBadge")
                        : t("mcp.tools.closedBadge")}
                    </span>
                  </div>

                  <div className="text-sm font-semibold text-cyber-text">
                    {t(tool.titleKey)}
                  </div>
                  <p className="text-xs text-cyber-muted leading-relaxed">
                    {t(tool.descKey)}
                  </p>
                  <div className="pt-1 flex items-center gap-1.5 text-[11px] font-mono text-cyber-muted">
                    <Terminal size={12} className="text-cyber-accent" />
                    <span>{t("mcp.tools.cliEquivalent", { cmd: tool.cliEquivalent })}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default MCPGatewayPage;
