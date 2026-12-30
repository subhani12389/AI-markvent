const STORAGE_KEY = "aimarkvent_internal_portal_v3";

/* =========================================================================
   1. ICONS & THREE-GROUP LOGIN / RBAC CONFIGURATION
   ========================================================================= */
const ICONS = {
  dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
  events: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="12" y1="14" x2="12" y2="18"/><line x1="10" y1="16" x2="14" y2="16"/></svg>',
  vendors: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>',
  government: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
  field: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  live: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"/></svg>',
  finance: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>',
  tasks: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  reports: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
  admin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  shieldAlert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  xCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>'
};

const LOGIN_GROUPS = {
  admin_backend: {
    id: "admin_backend",
    kicker: "Group 1",
    title: "Administration & Backend",
    shortLabel: "Group 1 · Admin & Backend",
    badgeClass: "",
    desc: "Platform governance, delegated operations, security controls, and vendor document verification queues.",
    accent: "var(--blue)",
    soft: "var(--blue-soft)",
    ink: "var(--navy)",
    border: "var(--blue-border)",
    icon: ICONS.admin,
    roles: ["Master Admin / Super Admin", "Associate Admin", "Backend / Verification Team"]
  },
  gov_association: {
    id: "gov_association",
    kicker: "Group 2",
    title: "Government & Association",
    shortLabel: "Group 2 · Govt & Association",
    badgeClass: "grp-gov",
    desc: "Jurisdictional event approvals, NOC reviews, departmental oversight, escalations, and immutable decision logs.",
    accent: "var(--green)",
    soft: "var(--green-soft)",
    ink: "var(--green)",
    border: "var(--green-border)",
    icon: ICONS.government,
    roles: ["Government Official", "Department Head", "Council / Association Head"]
  },
  field_ops: {
    id: "field_ops",
    kicker: "Group 3",
    title: "Field Operations",
    shortLabel: "Group 3 · Field Operations",
    badgeClass: "grp-field",
    desc: "Assigned visits, GPS check-ins, photo evidence capture, field notes, and operational issue reporting.",
    accent: "var(--marigold)",
    soft: "var(--marigold-soft)",
    ink: "var(--marigold-text)",
    border: "var(--marigold-border)",
    icon: ICONS.field,
    roles: ["Assigned Tasks", "Visit Management"]
  }
};

const ROLE_LABELS = {
  master_admin: "Master Admin",
  associate_admin: "Associate Admin",
  backend_team: "Backend Team",
  government_official: "Government Official",
  department_head: "Department Head",
  association_head: "Council / Association Head",
  field_team: "Field Operations"
};

const ROLE_NAME_TO_ID = {
  "Master Admin": "master_admin",
  "Master Admin / Super Admin": "master_admin",
  "Associate Admin": "associate_admin",
  "Backend Team": "backend_team",
  "Backend / Verification Team": "backend_team",
  "Government Official": "government_official",
  "Department Head": "department_head",
  "Council / Association Head": "association_head",
  "Field Operations": "field_team",
  "Field Team": "field_team"
};

const ROLE_POLICY = {
  master_admin: {
    group: "admin_backend",
    label: "Master Admin",
    scopeSummary: "Platform-wide unrestricted authority across all districts, departments, finances, and security controls.",
    landing: "dashboard",
    modules: ["dashboard", "events", "vendors", "government", "field", "live", "finance", "tasks", "reports", "admin"],
    actions: {
      dashboard: ["view", "stage"],
      events: ["view", "edit", "delete", "stage", "export"],
      vendors: ["view", "create", "edit", "verify", "reject", "return", "delete", "export"],
      government: ["view", "create", "edit", "approve", "reject", "clarify", "delete", "export", "docs"],
      field: ["view", "create", "edit", "alert", "gps", "upload", "export"],
      live: ["view", "edit", "delete"],
      finance: ["view", "create", "edit", "delete", "export", "manage"],
      tasks: ["view", "create", "edit", "delete", "export"],
      reports: ["view", "export"],
      admin: ["view", "create", "edit", "toggle", "manage", "audit"]
    },
    dataScope: { events: "all", vendors: "all", government: "all", field: "all", tasks: "all", finance: "all", users: "all" }
  },
  associate_admin: {
    group: "admin_backend",
    label: "Associate Admin",
    scopeSummary: "Delegated operational management. Cannot modify Master Admin accounts or perform unrestricted financial deletes.",
    landing: "dashboard",
    modules: ["dashboard", "events", "vendors", "government", "field", "live", "finance", "tasks", "reports", "admin"],
    actions: {
      dashboard: ["view", "stage"],
      events: ["view", "edit", "stage", "export"],
      vendors: ["view", "create", "edit", "verify", "return", "export"],
      government: ["view", "create", "edit", "clarify", "export", "docs"],
      field: ["view", "create", "edit", "alert", "gps", "upload", "export"],
      live: ["view", "edit"],
      finance: ["view", "create", "export"],
      tasks: ["view", "create", "edit", "export"],
      reports: ["view", "export"],
      admin: ["view", "create", "toggle", "audit"]
    },
    dataScope: { events: "region", vendors: "all", government: "all", field: "all", tasks: "all", finance: "region", users: "non_master" }
  },
  backend_team: {
    group: "admin_backend",
    label: "Backend Team",
    scopeSummary: "Assigned vendor verification queue only. Handles document review and account activation; no statutory approvals or finance access.",
    landing: "dashboard",
    modules: ["dashboard", "vendors", "tasks", "reports"],
    actions: {
      dashboard: ["view"],
      vendors: ["view", "verify", "return", "export"],
      tasks: ["view", "edit"],
      reports: ["view", "export"]
    },
    dataScope: { events: "none", vendors: "assigned_queue", government: "none", field: "none", tasks: "assigned", finance: "none", users: "none" }
  },
  government_official: {
    group: "gov_association",
    label: "Government Official",
    scopeSummary: "Departmental jurisdiction only. Reviews routed event apps, requests clarifications, and records approve/reject decisions.",
    landing: "dashboard",
    modules: ["dashboard", "events", "government", "tasks", "reports"],
    actions: {
      dashboard: ["view"],
      events: ["view"],
      government: ["view", "approve", "reject", "clarify", "docs", "export"],
      tasks: ["view", "edit"],
      reports: ["view", "export"]
    },
    dataScope: { events: "department_routed", vendors: "none", government: "department", field: "none", tasks: "assigned", finance: "none", users: "none" }
  },
  department_head: {
    group: "gov_association",
    label: "Department Head",
    scopeSummary: "Oversight of departmental approvals & escalations. Decisions are append-only and cannot be silently overwritten.",
    landing: "dashboard",
    modules: ["dashboard", "events", "government", "live", "tasks", "reports"],
    actions: {
      dashboard: ["view"],
      events: ["view", "export"],
      government: ["view", "escalate", "docs", "export"],
      live: ["view"],
      tasks: ["view", "create", "edit"],
      reports: ["view", "export"]
    },
    dataScope: { events: "department_routed", vendors: "none", government: "department_or_region", field: "none", tasks: "department", finance: "none", users: "none" }
  },
  association_head: {
    group: "gov_association",
    label: "Council / Association Head",
    scopeSummary: "Regional governance oversight, escalations, and coordination. Read-only on statutory approval decisions.",
    landing: "dashboard",
    modules: ["dashboard", "events", "government", "vendors", "live", "reports"],
    actions: {
      dashboard: ["view"],
      events: ["view", "export"],
      government: ["view", "escalate", "docs", "export"],
      vendors: ["view"],
      live: ["view"],
      reports: ["view", "export"]
    },
    dataScope: { events: "region", vendors: "region", government: "region", field: "none", tasks: "none", finance: "none", users: "none" }
  },
  field_team: {
    group: "field_ops",
    label: "Field Operations",
    scopeSummary: "Assigned tasks & visit management. Captures GPS, photo evidence, visit notes, and reports operational issues.",
    landing: "tasks",
    modules: ["tasks", "field"],
    actions: {
      tasks: ["view", "edit", "reportIssue"],
      field: ["view", "create", "gps", "upload", "reportIssue"]
    },
    dataScope: { events: "none", vendors: "none", government: "none", field: "assigned_team", tasks: "assigned", finance: "none", users: "none" }
  }
};

const MODULES = [
  { id: "dashboard", color: "var(--amber-icon)", icon: ICONS.dashboard },
  { id: "events", color: "var(--orange-icon-soft)", icon: ICONS.events },
  { id: "vendors", color: "var(--green-bright)", icon: ICONS.vendors },
  { id: "government", color: "var(--sky)", icon: ICONS.government },
  { id: "field", color: "var(--green-bright)", icon: ICONS.field },
  { id: "live", color: "var(--turmeric-bright)", icon: ICONS.live },
  { id: "finance", color: "var(--amber-icon)", icon: ICONS.finance },
  { id: "tasks", color: "var(--orange-icon-deep)", icon: ICONS.tasks },
  { id: "reports", color: "var(--sky)", icon: ICONS.reports },
  { id: "admin", color: "var(--turmeric-bright)", icon: ICONS.admin }
];

const I18N = {
  en: {
    portalSub: "Internal Management Portal",
    pilotPill: "NTR District Pilot",
    phaseNote: "Phase 1 · Role-Based Operations & Approvals",
    demoText: "Demo RBAC mode — changes and access logs are saved locally in this browser. Connect a backend API & RLS database for production enforcement.",
    resetDemo: "Reset sample data",
    notifications: "Notifications",
    markAllRead: "Mark all read",
    garlandTitle: "Event status garland",
    garlandDesc: "Each marigold blooms as your event moves from enquiry to completion.",
    filterByArea: "Area filter",
    allAreas: "All Areas",
    permissionAlerts: "Permission alerts",
    trackAll: "Track all →",
    upcomingEvents: "All upcoming events",
    budgetView: "Events view",
    eventTrend: "Event trend",
    regionOverview: "Region-wise overview",
    recentActivities: "Recent activities",
    searchPlaceholder: "Search this section...",
    noMatches: "No matching records found within your authorized scope.",
    stages: ["Submitted", "Quotes received", "Confirmed", "Completed"],
    stageHints: { done: "Completed", current: "Current stage", upcoming: "Upcoming" },
    nav: {
      dashboard: "Dashboard", events: "Event Management", vendors: "Vendor Verification",
      government: "Government Coordination", field: "Visit Management", live: "Live Monitoring",
      finance: "Finance", tasks: "Internal Tasks", reports: "Reports", admin: "Administration"
    },
    desc: {
      dashboard: "Role-specific operations overview for NTR District",
      events: "Event applications, budgets, and stage progress within your scope",
      vendors: "Verify documents, review vendor applications, and manage status",
      government: "Department permissions, NOC records, and decision history",
      field: "GPS check-ins, photo evidence, visit notes, and issue reporting",
      live: "Real-time event readiness, delays, and active response feed",
      finance: "Restricted financial ledger, invoices, and authorized exports",
      tasks: "Assigned tasks, status updates, and issue escalations",
      reports: "Export CSV reports filtered to your authorized data scope",
      admin: "User accounts, role permissions, security overview, and audit logs"
    },
    newBtn: {
      vendors: "Add Vendor",
      government: "New Request", field: "Log Visit",
      finance: "Add Transaction", tasks: "New Task", admin: "Add User"
    }
  },
  te: {
    portalSub: "అంతర్గత నిర్వహణ పోర్టల్",
    pilotPill: "ఎన్టీఆర్ జిల్లా పైలట్",
    phaseNote: "దశ 1 · రోల్ ఆధారిత కార్యకలాపాలు",
    demoText: "డెమో RBAC మోడ్ — మార్పులు మరియు ఆడిట్ లాగ్స్ ఈ బ్రౌజర్‌లో సేవ్ అవుతాయి.",
    resetDemo: "డెమో డేటా రీసెట్",
    notifications: "నోటిఫికేషన్‌లు",
    markAllRead: "అన్నీ చదివినట్లు గుర్తించు",
    garlandTitle: "ఈవెంట్ స్థితి పూలమాల",
    garlandDesc: "మీ ఈవెంట్ దశలవారీగా ముందుకెళ్తున్న కొద్దీ ప్రతి బంతిపువ్వు వికసిస్తుంది.",
    filterByArea: "ప్రాంతం ఫిల్టర్",
    allAreas: "అన్ని ప్రాంతాలు",
    permissionAlerts: "అనుమతి హెచ్చరికలు",
    trackAll: "అన్నీ చూడండి →",
    upcomingEvents: "రాబోయే ఈవెంట్లు",
    budgetView: "ఈవెంట్ల జాబితా",
    eventTrend: "ఈవెంట్ ధోరణి",
    regionOverview: "ప్రాంతాల వారీగా సమీక్ష",
    recentActivities: "తాజా కార్యకలాపాలు",
    searchPlaceholder: "ఈ విభాగంలో వెతకండి...",
    noMatches: "మీ అనుమతుల పరిధిలో రికార్డులు లభించలేదు.",
    stages: ["సమర్పించబడింది", "కొటేషన్లు అందాయి", "నిర్ధారించబడింది", "పూర్తయింది"],
    stageHints: { done: "పూర్తయింది", current: "ప్రస్తుత దశ", upcoming: "రాబోయేది" },
    nav: {
      dashboard: "డాష్‌బోర్డ్", events: "ఈవెంట్ నిర్వహణ", vendors: "వెండర్ ధృవీకరణ",
      government: "ప్రభుత్వ సమన్వయం", field: "విజిట్ నిర్వహణ", live: "లైవ్ మానిటరింగ్",
      finance: "ఆర్థిక విభాగం", tasks: "కేటాయించిన పనులు", reports: "నివేదికలు", admin: "పరిపాలన"
    },
    desc: {
      dashboard: "ఎన్టీఆర్ జిల్లాలో మీ పాత్రకు తగిన సమీక్ష",
      events: "మీ పరిధిలోని ఈవెంట్ దరఖాస్తులు మరియు పురోగతి",
      vendors: "వెండర్ పత్రాల ధృవీకరణ మరియు స్థితి నిర్వహణ",
      government: "శాఖల అనుమతులు, NOC పత్రాలు మరియు నిర్ణయ చరిత్ర",
      field: "GPS చెక్-ఇన్‌లు, ఫోటో ఆధారాలు మరియు సమస్యల నివేదిక",
      live: "రియల్-టైమ్ ఈవెంట్ స్థితి మరియు లైవ్ అప్‌డేట్‌లు",
      finance: "పరిమిత ఆర్థిక లావాదేవీలు మరియు ఇన్‌వాయిస్‌లు",
      tasks: "కేటాయించిన పనులు మరియు స్థితి అప్‌డేట్‌లు",
      reports: "మీ అనుమతుల పరిధిలో CSV నివేదికలను డౌన్‌లోడ్ చేయండి",
      admin: "వినియోగదారుల పాత్రలు, అనుమతులు మరియు ఆడిట్ లాగ్స్"
    },
    newBtn: {
      vendors: "వెండర్ జోడించు",
      government: "కొత్త అభ్యర్థన", field: "సందర్శన నమోదు",
      finance: "లావాదేవీ జోడించు", tasks: "కొత్త పని", admin: "వినియోగదారు జోడించు"
    }
  }
};

/* =========================================================================
   2. DEFAULT STATE & NON-DESTRUCTIVE MIGRATION
   ========================================================================= */
function defaultUsers() {
  return [
    { id: "usr-1", name: "Lakshmi Narayana", roleId: "master_admin", role: "Master Admin", group: "admin_backend", region: "All Regions", department: "Executive & Platform", team: "Executive", modules: ["dashboard", "events", "vendors", "government", "field", "live", "finance", "tasks", "reports", "admin"], active: true },
    { id: "usr-2", name: "Sravani Reddy", roleId: "associate_admin", role: "Associate Admin", group: "admin_backend", region: "All Regions", department: "Operations", team: "Operations", modules: ["dashboard", "events", "vendors", "government", "field", "live", "finance", "tasks", "reports", "admin"], active: true },
    { id: "usr-3", name: "Venkatesh Naidu", roleId: "associate_admin", role: "Associate Admin", group: "admin_backend", region: "Vijayawada", department: "Operations", team: "Operations", modules: ["dashboard", "events", "vendors", "live", "tasks", "reports"], active: true },
    { id: "usr-4", name: "Ramesh Varma", roleId: "backend_team", role: "Backend Team", group: "admin_backend", region: "NTR District", department: "Vendor Verification", team: "Verification Queue", modules: ["dashboard", "vendors", "tasks", "reports"], active: true },
    { id: "usr-5", name: "Haritha Rao", roleId: "backend_team", role: "Backend Team", group: "admin_backend", region: "Mangalagiri", department: "Vendor Verification", team: "Verification Queue", modules: ["dashboard", "vendors", "tasks", "reports"], active: true },
    { id: "usr-6", name: "Prakash Rao", roleId: "government_official", role: "Government Official", group: "gov_association", region: "Vijayawada", department: "Police Department", team: "Licensing", modules: ["dashboard", "events", "government", "tasks", "reports"], active: true },
    { id: "usr-7", name: "Meena Kumari", roleId: "government_official", role: "Government Official", group: "gov_association", region: "Vijayawada", department: "Local Municipal / Civic Office", team: "Permissions", modules: ["dashboard", "events", "government", "tasks", "reports"], active: true },
    { id: "usr-8", name: "Anitha Devi", roleId: "department_head", role: "Department Head", group: "gov_association", region: "NTR District", department: "Local Municipal / Civic Office", team: "Oversight", modules: ["dashboard", "events", "government", "live", "tasks", "reports"], active: true },
    { id: "usr-9", name: "Subba Rao", roleId: "association_head", role: "Council / Association Head", group: "gov_association", region: "NTR District", department: "District Association", team: "Council", modules: ["dashboard", "events", "government", "vendors", "live", "reports"], active: true },
    { id: "usr-10", name: "Karthik Nair", roleId: "field_team", role: "Field Operations", group: "field_ops", region: "Ibrahimpatnam", department: "Field Operations", team: "Team Gamma", modules: ["tasks", "field"], active: true },
    { id: "usr-11", name: "Swapna Choudary", roleId: "field_team", role: "Field Operations", group: "field_ops", region: "Vijayawada", department: "Field Operations", team: "Team Alpha", modules: ["tasks", "field"], active: true },
    { id: "usr-12", name: "Padma Sri", roleId: "field_team", role: "Field Operations", group: "field_ops", region: "Mangalagiri", department: "Field Operations", team: "Team Beta", modules: ["tasks", "field"], active: true }
  ];
}

function defaultState() {
  return {
    lang: "en",
    session: null,
    selectedArea: "All",
    selectedEventId: "evt-1",
    events: [
      { id: "evt-1", name: "Tech Summit 2026", location: "Vijayawada", date: "14 Feb 2027", guests: 220, budget: 250000, stage: 1, status: "Quotes received", quotes: 3, departments: ["Local Municipal / Civic Office", "Police Department"], notes: "Stage & AV quotes received from verified vendors Sunshine Events and Galaxy Lights." },
      { id: "evt-2", name: "New Home Gruhapravesam & Lunch", location: "Mangalagiri", date: "20 Dec 2026", guests: 150, budget: 90000, stage: 0, status: "Submitted", quotes: 0, departments: ["Local Municipal / Civic Office"], notes: "Assigned to Haritha Rao and Padma Sri for onboarding follow-up." },
      { id: "evt-3", name: "Business Expo", location: "Powerpet", date: "25 Dec 2026", guests: 480, budget: 420000, stage: 2, status: "Confirmed", quotes: 5, departments: ["Police Department"], notes: "Venue & police permissions cleared by Prakash Rao." },
      { id: "evt-4", name: "Cultural Fest", location: "Ibrahimpatnam", date: "28 Dec 2026", guests: 600, budget: 310000, stage: 3, status: "Completed", quotes: 4, departments: ["District Association"], notes: "All event deliverables signed off by Subba Rao and Team Gamma." },
      { id: "evt-5", name: "Trade Fair", location: "NTR District", date: "30 Dec 2026", guests: 340, budget: 185000, stage: 1, status: "Pending", quotes: 1, departments: ["Local Municipal / Civic Office", "Police Department"], notes: "Fire safety layout review requested." },
      { id: "evt-6", name: "Sankranti Handicrafts Mela", location: "Vijayawada", date: "13 Jan 2027", guests: 800, budget: 540000, stage: 2, status: "Confirmed", quotes: 6, departments: ["Local Municipal / Civic Office", "District Association"], notes: "Stall layout verified by Swapna Choudary." }
    ],
    vendors: [
      { id: "vnd-1", name: "Sunshine Events", category: "Decor", location: "Vijayawada", rating: 4.8, status: "Verified", phone: "98480-11223", assignedTo: "Ramesh Varma", docs: ["GST Certificate", "PAN Card", "Trade License"], notes: "Verified by Ramesh Varma." },
      { id: "vnd-2", name: "Elite Caterers", category: "Catering", location: "Mangalagiri", rating: 4.7, status: "Verified", phone: "98480-22445", assignedTo: "Haritha Rao", docs: ["FSSAI License", "GST Certificate"], notes: "Approved for event bidding by Haritha Rao." },
      { id: "vnd-3", name: "Prime Sound", category: "Audio", location: "Ibrahimpatnam", rating: 4.5, status: "Pending", phone: "98480-33556", assignedTo: "Ramesh Varma", docs: ["GST Certificate", "Equipment List (Pending)"], notes: "Awaiting proof of liability insurance." },
      { id: "vnd-4", name: "Galaxy Lights", category: "Lighting", location: "Vijayawada", rating: 4.6, status: "Returned", phone: "98480-44667", assignedTo: "Haritha Rao", docs: ["Safety Certificate (Expired)"], notes: "Returned for renewed electrical safety document." },
      { id: "vnd-5", name: "Krishna Tent House", category: "Rentals", location: "Powerpet", rating: 4.6, status: "Verified", phone: "98480-66779", assignedTo: "Ramesh Varma", docs: ["GST Certificate", "Fire Retardant Cert"], notes: "Approved for Business Expo." },
      { id: "vnd-6", name: "Dream Rentals", category: "Rentals", location: "NTR District", rating: 4.4, status: "Rejected", phone: "98480-55778", assignedTo: "Venkatesh Naidu", docs: ["Incomplete KYC"], notes: "KYC verification failed." }
    ],
    government: [
      {
        id: "gov-1", event: "Tech Summit 2026", region: "Vijayawada", department: "Local Municipal / Civic Office",
        priority: "High", status: "Clarification needed", escalated: true,
        nocDocs: ["Site_Plan_v2.pdf", "Parking_Layout_Draft.pdf"],
        notes: "Submit updated parking & entry plan.",
        decisionHistory: [
          { by: "Meena Kumari", role: "Government Official", action: "Clarification needed", note: "Entry gate parking map requires revision.", timestamp: "2026-12-26 10:15" }
        ]
      },
      {
        id: "gov-2", event: "Business Expo", region: "Powerpet", department: "Police Department",
        priority: "Medium", status: "Approved", escalated: false,
        nocDocs: ["Traffic_NOC_2026.pdf"],
        notes: "Traffic clearance granted.",
        decisionHistory: [
          { by: "Prakash Rao", role: "Government Official", action: "Approved", note: "Crowd control plan accepted.", timestamp: "2026-12-24 14:30" }
        ]
      },
      {
        id: "gov-3", event: "Cultural Fest", region: "Ibrahimpatnam", department: "District Association",
        priority: "Low", status: "Approved", escalated: false,
        nocDocs: ["Stage_Compliance.pdf"],
        notes: "Association guidelines cleared.",
        decisionHistory: [
          { by: "Subba Rao", role: "Council / Association Head", action: "Approved", note: "Cleared with standard noise limit.", timestamp: "2026-12-22 11:05" }
        ]
      },
      {
        id: "gov-4", event: "Trade Fair", region: "NTR District", department: "Local Municipal / Civic Office",
        priority: "High", status: "Pending", escalated: true,
        nocDocs: ["Exit_Corridor_Map.pdf"],
        notes: "Awaiting exit corridor verification.",
        decisionHistory: []
      },
      {
        id: "gov-5", event: "Tech Summit 2026", region: "Vijayawada", department: "Police Department",
        priority: "High", status: "Pending", escalated: false,
        nocDocs: ["Security_Plan_Summit.pdf"],
        notes: "Routed for police clearance.",
        decisionHistory: []
      },
      {
        id: "gov-6", event: "Sankranti Handicrafts Mela", region: "Vijayawada", department: "District Association",
        priority: "Medium", status: "Approved", escalated: false,
        nocDocs: ["Artisan_Stall_List.pdf"],
        notes: "Approved by Council & Association.",
        decisionHistory: [
          { by: "Subba Rao", role: "Council / Association Head", action: "Approved", note: "Vendor stall spacing compliant.", timestamp: "2026-12-27 16:00" }
        ]
      }
    ],
    fieldUpdates: [
      { id: "fld-1", team: "Team Gamma", assignedTo: "Karthik Nair", location: "Ibrahimpatnam", visitType: "Vendor Visit", visits: 12, gps: "16.5832, 80.5210", photoName: "", photoData: "", note: "Flagged parking bottleneck near west gate for Cultural Fest.", time: "2 hrs ago", alert: true },
      { id: "fld-2", team: "Team Gamma", assignedTo: "Karthik Nair", location: "Vijayawada", visitType: "Customer Visit", visits: 4, gps: "16.5062, 80.6480", photoName: "", photoData: "", note: "Captured stage dimension measurements with Tech Summit venue manager.", time: "5 hrs ago", alert: false },
      { id: "fld-3", team: "Team Alpha", assignedTo: "Swapna Choudary", location: "Vijayawada", visitType: "Site Check", visits: 15, gps: "16.5193, 80.6305", photoName: "", photoData: "", note: "Verified stall markings and power outlets for Sankranti Handicrafts Mela.", time: "3 hrs ago", alert: false },
      { id: "fld-4", team: "Team Beta", assignedTo: "Padma Sri", location: "Mangalagiri", visitType: "Onboarding", visits: 9, gps: "16.4307, 80.5681", photoName: "", photoData: "", note: "Collected FSSAI and GST copies from Elite Caterers.", time: "4 hrs ago", alert: false },
      { id: "fld-5", team: "Team Alpha", assignedTo: "Swapna Choudary", location: "Powerpet", visitType: "Vendor Visit", visits: 6, gps: "16.7107, 81.0952", photoName: "", photoData: "", note: "Inspected fire-retardant canopies supplied by Krishna Tent House.", time: "1 day ago", alert: false }
    ],
    liveItems: [
      { id: "liv-1", name: "Tech Summit 2026 · Hall A", location: "Vijayawada", status: "Active", update: "Check-in desk online, 82% vendors ready", time: "2 min ago" },
      { id: "liv-2", name: "Business Expo · Pavilion B", location: "Powerpet", status: "Active", update: "Power & backup generator tested", time: "5 min ago" },
      { id: "liv-3", name: "Trade Fair · Gate 2", location: "NTR District", status: "Delayed", update: "Sound equipment delivery delayed by 30 min", time: "8 min ago" },
      { id: "liv-4", name: "Cultural Fest · Stage", location: "Ibrahimpatnam", status: "Completed", update: "Wrap-up inspection signed off", time: "14 min ago" }
    ],
    finance: [
      { id: "fin-1", date: "2026-12-15", event: "Tech Summit 2026", region: "Vijayawada", type: "Booking Advance", amount: 50000, status: "Success" },
      { id: "fin-2", date: "2026-12-14", event: "Business Expo", region: "Powerpet", type: "Vendor Settlement", amount: 75000, status: "Success" },
      { id: "fin-3", date: "2026-12-13", event: "Cultural Fest", region: "Ibrahimpatnam", type: "Permit Fee", amount: 25000, status: "Pending" },
      { id: "fin-4", date: "2026-12-12", event: "Trade Fair", region: "NTR District", type: "Deposit", amount: 60000, status: "Success" },
      { id: "fin-5", date: "2026-12-10", event: "Sankranti Handicrafts Mela", region: "Vijayawada", type: "Booking Advance", amount: 120000, status: "Success" },
      { id: "fin-6", date: "2026-12-08", event: "Dream Rentals", region: "NTR District", type: "Refund", amount: 15000, status: "Completed" }
    ],
    tasks: [
      { id: "tsk-1", title: "Verify Prime Sound audio documents", owner: "Ramesh Varma", department: "Vendor Verification", scope: "My Tasks", priority: "High", status: "Pending" },
      { id: "tsk-2", title: "Review Galaxy Lights electrical safety cert", owner: "Haritha Rao", department: "Vendor Verification", scope: "Team Tasks", priority: "Medium", status: "In Progress" },
      { id: "tsk-3", title: "Inspect Ibrahimpatnam west gate parking", owner: "Karthik Nair", department: "Field Operations", scope: "My Tasks", priority: "High", status: "In Progress" },
      { id: "tsk-4", title: "Collect renewed license for Galaxy Lights", owner: "Swapna Choudary", department: "Field Operations", scope: "My Tasks", priority: "Medium", status: "Pending" },
      { id: "tsk-5", title: "Complete catering onboarding checklist", owner: "Padma Sri", department: "Field Operations", scope: "Team Tasks", priority: "Low", status: "Completed" },
      { id: "tsk-6", title: "Review Tech Summit police clearance", owner: "Prakash Rao", department: "Police Department", scope: "Team Tasks", priority: "High", status: "Pending" },
      { id: "tsk-7", title: "Escalate Municipal Office parking revision", owner: "Anitha Devi", department: "Local Municipal / Civic Office", scope: "Team Tasks", priority: "High", status: "In Progress" },
      { id: "tsk-8", title: "Prepare weekly district compliance summary", owner: "Sravani Reddy", department: "Operations", scope: "Team Tasks", priority: "Low", status: "Completed" }
    ],
    weeklyReports: [
      { id: "wk-4", period: "Week 4 · Dec 22–28, 2026", eventsReviewed: 6, vendorsVerified: 5, approvalsCleared: 4, fieldVisits: 21, collections: 195000, preparedBy: "Sravani Reddy", status: "Completed" },
      { id: "wk-3", period: "Week 3 · Dec 15–21, 2026", eventsReviewed: 5, vendorsVerified: 4, approvalsCleared: 3, fieldVisits: 18, collections: 135000, preparedBy: "Venkatesh Naidu", status: "Completed" },
      { id: "wk-2", period: "Week 2 · Dec 08–14, 2026", eventsReviewed: 4, vendorsVerified: 3, approvalsCleared: 2, fieldVisits: 15, collections: 110000, preparedBy: "Ramesh Varma", status: "Completed" },
      { id: "wk-1", period: "Week 1 · Dec 01–07, 2026", eventsReviewed: 4, vendorsVerified: 2, approvalsCleared: 2, fieldVisits: 12, collections: 85000, preparedBy: "Haritha Rao", status: "Completed" }
    ],
    monthlyReports: [
      { id: "mo-4", period: "December 2026", eventsReviewed: 19, vendorsVerified: 14, approvalsCleared: 11, fieldVisits: 66, collections: 525000, preparedBy: "Lakshmi Narayana", status: "In Progress" },
      { id: "mo-3", period: "November 2026", eventsReviewed: 16, vendorsVerified: 12, approvalsCleared: 9, fieldVisits: 54, collections: 460000, preparedBy: "Sravani Reddy", status: "Completed" },
      { id: "mo-2", period: "October 2026", eventsReviewed: 14, vendorsVerified: 10, approvalsCleared: 8, fieldVisits: 48, collections: 390000, preparedBy: "Sravani Reddy", status: "Completed" },
      { id: "mo-1", period: "September 2026", eventsReviewed: 12, vendorsVerified: 9, approvalsCleared: 7, fieldVisits: 41, collections: 315000, preparedBy: "Venkatesh Naidu", status: "Completed" }
    ],
    users: defaultUsers(),
    notifications: [
      { id: "n-1", title: "Clarification needed: Municipal Office", sub: "Tech Summit 2026 · parking plan requested", target: "government", group: "gov_association", unread: true },
      { id: "n-2", title: "Vendor awaiting document review", sub: "Prime Sound · liability proof pending", target: "vendors", group: "admin_backend", unread: true },
      { id: "n-3", title: "Field task assigned: West Gate Check", sub: "Karthik Nair · Ibrahimpatnam", target: "tasks", group: "field_ops", unread: true }
    ],
    auditLogs: [
      { id: "aud-1", text: "Department clarification requested · Local Municipal Office", actor: "Meena Kumari", role: "Government Official", denied: false, time: "2026-12-26 10:15" },
      { id: "aud-2", text: "Vendor verified · Elite Caterers (Mangalagiri)", actor: "Haritha Rao", role: "Backend Team", denied: false, time: "2026-12-26 09:42" },
      { id: "aud-3", text: "Event stage updated · Business Expo → Confirmed", actor: "Lakshmi Narayana", role: "Master Admin", denied: false, time: "2026-12-25 18:10" },
      { id: "aud-4", text: "Field alert raised · Ibrahimpatnam west gate", actor: "Karthik Nair", role: "Field Operations", denied: false, time: "2026-12-25 15:25" }
    ]
  };
}

function migrateState(parsed) {
  const base = defaultState();
  const merged = { ...base, ...parsed };
  const byName = new Set((merged.users || []).map(u => (u.name || "").toLowerCase()));
  // Preserve existing users and map old role labels cleanly without email exposure
  merged.users = (merged.users || []).map(u => {
    const roleId = u.roleId && ROLE_POLICY[u.roleId] ? u.roleId : (ROLE_NAME_TO_ID[u.role] || "associate_admin");
    const policy = ROLE_POLICY[roleId];
    return {
      id: u.id,
      name: u.name,
      roleId,
      role: ROLE_LABELS[roleId],
      group: u.group || policy.group,
      region: u.region || "NTR District",
      department: u.department || (roleId === "government_official" ? "Police Department" : roleId === "field_team" ? "Field Operations" : "Operations"),
      team: u.team || ROLE_LABELS[roleId],
      modules: Array.isArray(u.modules) && u.modules.length ? u.modules : policy.modules,
      active: u.active !== false
    };
  });
  for (const def of defaultUsers()) {
    if (!byName.has(def.name.toLowerCase())) {
      merged.users.push(def);
    }
  }
  merged.weeklyReports = Array.isArray(merged.weeklyReports) && merged.weeklyReports.length ? merged.weeklyReports : base.weeklyReports;
  merged.monthlyReports = Array.isArray(merged.monthlyReports) && merged.monthlyReports.length ? merged.monthlyReports : base.monthlyReports;
  merged.vendors = (merged.vendors || []).map(v => ({
    ...v,
    assignedTo: v.assignedTo || "Ramesh Varma",
    docs: Array.isArray(v.docs) ? v.docs : ["GST Certificate", "KYC Document"],
    notes: v.notes || ""
  }));
  merged.government = (merged.government || []).map(g => ({
    ...g,
    region: g.region || "NTR District",
    escalated: Boolean(g.escalated),
    nocDocs: Array.isArray(g.nocDocs) ? g.nocDocs : ["Application_Packet.pdf"],
    decisionHistory: Array.isArray(g.decisionHistory) ? g.decisionHistory : []
  }));
  merged.fieldUpdates = (merged.fieldUpdates || []).map(f => ({
    ...f,
    assignedTo: f.assignedTo || "Karthik Nair",
    visitType: f.visitType || "Vendor Visit",
    gps: f.gps || "",
    photoName: f.photoName || "",
    photoData: f.photoData || ""
  }));
  merged.tasks = (merged.tasks || []).map(x => ({
    ...x,
    department: x.department || "Operations"
  }));
  merged.auditLogs = (merged.auditLogs || []).map(a => ({
    ...a,
    actor: a.actor || "System",
    role: a.role || "Portal",
    denied: Boolean(a.denied)
  }));
  merged.notifications = (merged.notifications || []).map(n => ({ ...n, group: n.group || "all" }));
  return merged;
}

let state = loadState();
let currentPage = "dashboard";
let searchQuery = "";
let activeFilters = { events: "All", vendors: "All", government: "All", financeTab: "Transactions", tasksScope: "All Tasks" };
let selectedLoginGroup = null;
let toastTimer = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return migrateState(JSON.parse(raw));
  } catch {
    return defaultState();
  }
}
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
}

/* =========================================================================
   3. CENTRALIZED RBAC POLICY & DATA-SCOPING GUARDS
   ========================================================================= */
function getCurrentUser() {
  if (!state.session || !state.session.authenticated) return null;
  const u = state.users.find(x => x.id === state.session.userId && x.active);
  if (!u) return null;
  return u;
}
function getPolicy(user = getCurrentUser()) {
  if (!user) return null;
  return ROLE_POLICY[user.roleId] || null;
}
function canAccessModule(user, moduleId) {
  const p = getPolicy(user);
  return Boolean(p && p.modules.includes(moduleId));
}
function can(user, moduleId, action) {
  const p = getPolicy(user);
  if (!p) return false;
  const list = p.actions[moduleId] || [];
  return list.includes(action);
}
function scopeRecords(user, moduleId, records) {
  const p = getPolicy(user);
  if (!p) return [];
  const mode = p.dataScope[moduleId] || "none";
  if (mode === "all") return records;
  if (mode === "none") return [];
  if (moduleId === "vendors") {
    if (mode === "assigned_queue") return records.filter(v => v.assignedTo === user.name || v.assignedTo === "Verification Queue");
    if (mode === "region") return records.filter(v => user.region === "NTR District" || user.region === "All Regions" || v.location === user.region);
  }
  if (moduleId === "government") {
    if (mode === "department") return records.filter(g => g.department === user.department);
    if (mode === "department_or_region") return records.filter(g => g.department === user.department || user.region === "NTR District" || g.region === user.region);
    if (mode === "region") return records.filter(g => user.region === "NTR District" || g.region === user.region);
  }
  if (moduleId === "events") {
    if (mode === "department_routed") return records.filter(e => !e.departments || e.departments.includes(user.department) || (user.roleId === "department_head" && user.region === "NTR District"));
    if (mode === "region") return records.filter(e => user.region === "All Regions" || user.region === "NTR District" || e.location === user.region);
  }
  if (moduleId === "field") {
    if (mode === "assigned_team") return records.filter(f => f.assignedTo === user.name || f.team === user.team);
  }
  if (moduleId === "tasks") {
    if (mode === "assigned") return records.filter(x => x.owner === user.name);
    if (mode === "department") return records.filter(x => x.department === user.department || x.owner === user.name);
  }
  if (moduleId === "finance") {
    if (mode === "region") return records.filter(f => user.region === "All Regions" || user.region === "NTR District" || f.region === user.region);
  }
  if (moduleId === "users") {
    if (mode === "non_master") return records.filter(u => u.roleId !== "master_admin");
  }
  return records;
}
function canModifyRecord(user, moduleId, action, record) {
  if (!can(user, moduleId, action)) return false;
  if (!record) return true;
  if (moduleId === "admin" && record.roleId === "master_admin" && user.roleId !== "master_admin") return false;
  const scoped = scopeRecords(user, moduleId, [record]);
  return scoped.length > 0;
}
function requireAuth(moduleId, action = "view", record = null) {
  const user = getCurrentUser();
  if (!user) {
    showLoginGateway();
    return false;
  }
  const ok = action === "view" && !record ? canAccessModule(user, moduleId) : canModifyRecord(user, moduleId, action, record);
  if (!ok) {
    addAudit(`ACCESS DENIED · ${action.toUpperCase()} on ${moduleId}`, true);
    saveState();
    toast(`Access denied: ${ROLE_LABELS[user.roleId]} cannot ${action} ${moduleId}`, "err");
    return false;
  }
  return true;
}

/* Utilities */
function nowStamp() {
  const d = new Date();
  const pad = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function t(key) {
  const dict = I18N[state.lang] || I18N.en;
  return dict[key] ?? I18N.en[key] ?? key;
}
function esc(v) {
  return String(v ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}
function fmtINR(n) {
  return "₹" + Number(n || 0).toLocaleString("en-IN");
}
function uid(prefix) {
  return prefix + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
}
function addAudit(text, denied = false) {
  const u = getCurrentUser();
  state.auditLogs.unshift({
    id: uid("aud"),
    text,
    actor: u ? u.name : "Anonymous",
    role: u ? ROLE_LABELS[u.roleId] : "Unauthenticated",
    denied,
    time: nowStamp()
  });
  state.auditLogs = state.auditLogs.slice(0, 40);
}
function addNotif(title, sub, target, group = "all") {
  state.notifications.unshift({ id: uid("n"), title, sub, target, group, unread: true });
  state.notifications = state.notifications.slice(0, 15);
  renderNotifs();
}
function statusClass(s) {
  return ({
    Approved: "approved", Verified: "verified", Success: "success", Completed: "completed", Active: "active-status",
    Pending: "pending", Submitted: "submitted",
    "In Progress": "progress", "Quotes received": "quotes", Returned: "quotes",
    Rejected: "rejected", Delayed: "delayed", "Clarification needed": "clarification",
    Confirmed: "review"
  })[s] || "review";
}
function priorityClass(p) {
  const x = String(p || "").toLowerCase();
  return x === "high" ? "high" : x === "low" ? "low" : "medium";
}
function toast(msg, kind = "ok") {
  const el = document.getElementById("toast");
  const txt = document.getElementById("toastText");
  el.className = "toast" + (kind === "warn" ? " warn" : kind === "err" ? " err" : "");
  txt.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2800);
}

/* =========================================================================
   4. THREE-CATEGORY LOGIN GATEWAY
   ========================================================================= */
function showLoginGateway(groupId = null) {
  selectedLoginGroup = groupId;
  document.getElementById("loginOverlay").hidden = false;
  renderLoginGateway();
}

function renderLoginGateway() {
  const host = document.getElementById("loginFormHost");
  host.hidden = false;
  host.innerHTML = `
    <h2 style="margin:4px 0 4px">AiMarkVent Internal Portal</h2>
    <p style="margin:0 0 16px">Select a workspace role to continue into the portal.</p>
    <form class="form-grid" id="loginForm">
      <div class="field">
        <label for="loginName">Your Name (optional)</label>
        <input class="filter" id="loginName" type="text" placeholder="Enter your name" value="">
      </div>
      <div class="field">
        <label for="loginRoleSelect">Role</label>
        <select class="filter" id="loginRoleSelect">
          <option value="master_admin">Master Admin</option>
          <option value="associate_admin">Associate Admin</option>
          <option value="backend_team">Backend Team</option>
          <option value="government_official">Government Official</option>
          <option value="department_head">Department Head</option>
          <option value="association_head">Council / Association Head</option>
          <option value="field_team">Field Operations</option>
        </select>
      </div>
      <button class="primary login-submit" type="submit">Sign In to Portal</button>
    </form>
  `;

  const requestedRole = new URLSearchParams(window.location.search).get("role");
  const roleSelect = document.getElementById("loginRoleSelect");
  if (roleSelect && requestedRole && ROLE_POLICY[requestedRole]) roleSelect.value = requestedRole;

  document.getElementById("loginForm").addEventListener("submit", e => {
    e.preventDefault();
    const roleId = document.getElementById("loginRoleSelect").value;
    const customName = document.getElementById("loginName").value.trim();
    const policy = ROLE_POLICY[roleId] || ROLE_POLICY.master_admin;
    let acct = state.users.find(u => u.roleId === roleId && u.active);
    if (!acct) {
      acct = {
        id: uid("usr"),
        name: customName || ROLE_LABELS[roleId],
        roleId,
        role: ROLE_LABELS[roleId],
        group: policy.group,
        region: "NTR District",
        department: roleId === "field_team" ? "Field Operations" : "Operations",
        team: ROLE_LABELS[roleId],
        modules: policy.modules,
        active: true
      };
      state.users.push(acct);
    }
    const displayName = customName || acct.name;
    state.session = {
      authenticated: true,
      userId: acct.id,
      displayName,
      loginGroup: acct.group,
      roleId: acct.roleId,
      loginAt: nowStamp()
    };
    state.selectedArea = "All";
    addAudit(`Signed in (${ROLE_LABELS[acct.roleId]})`);
    saveState();
    document.getElementById("loginOverlay").hidden = true;
    applyStaticI18n();
    renderNotifs();
    const targetHash = (window.location.hash || "").replace(/^#/, "");
    const landing = targetHash && policy.modules.includes(targetHash) ? targetHash : (policy.landing || "dashboard");
    go(landing);
    toast(`Welcome, ${displayName}`);
  });
}

/* =========================================================================
   5. MARIGOLD SVG GARLAND & AREA-WISE FILTER
   ========================================================================= */
function marigoldFlowerSVG(cx, cy, mode) {
  const petals = [];
  const outerR = mode === "current" ? 13.5 : 11;
  const petalR = mode === "current" ? 5.6 : 4.6;
  for (let i = 0; i < 8; i++) {
    const a = (i * 45) * Math.PI / 180;
    const px = (cx + Math.cos(a) * outerR * 0.65).toFixed(1);
    const py = (cy + Math.sin(a) * outerR * 0.65).toFixed(1);
    const fill = mode === "upcoming" ? "var(--garland-petal-idle)" : (i % 2 === 0 ? "#F28C0F" : "#F6C21C");
    const stroke = mode === "upcoming" ? "var(--garland-petal-stroke)" : "#D97706";
    petals.push(`<circle cx="${px}" cy="${py}" r="${petalR}" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`);
  }
  if (mode === "current") {
    return `<circle cx="${cx}" cy="${cy}" r="24" fill="#F6C21C" opacity="0.22"/>${petals.join("")}<circle cx="${cx}" cy="${cy}" r="5.5" fill="#102552"/><circle cx="${cx}" cy="${cy}" r="2" fill="#F6C21C"/>`;
  }
  if (mode === "done") {
    return `${petals.join("")}<circle cx="${cx}" cy="${cy}" r="6.5" fill="#1F6B45"/><path d="M${cx - 3} ${cy} l2 2.2 4 -4.4" stroke="#FFFFFF" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  return `${petals.join("")}<circle cx="${cx}" cy="${cy}" r="4.5" fill="#FFFFFF" stroke="var(--garland-petal-stroke)" stroke-width="1"/>`;
}

function getScopedEvents(user) {
  return scopeRecords(user, "events", state.events);
}
function getDashboardAreas(user) {
  return [...new Set(getScopedEvents(user).map(e => e.location).filter(Boolean))];
}
function getFilteredDashboardEvents(user) {
  const scoped = getScopedEvents(user);
  const area = state.selectedArea || "All";
  const areas = [...new Set(scoped.map(e => e.location).filter(Boolean))];
  if (area === "All" || !areas.includes(area)) return scoped;
  return scoped.filter(e => e.location === area);
}

function buildGarlandCard(user) {
  const scoped = getScopedEvents(user);
  if (!scoped.length) return "";
  const areas = getDashboardAreas(user);
  const activeArea = (state.selectedArea && areas.includes(state.selectedArea)) ? state.selectedArea : "All";
  const filteredEvents = activeArea === "All" ? scoped : scoped.filter(e => e.location === activeArea);
  const ev = filteredEvents.find(e => e.id === state.selectedEventId) || filteredEvents[0] || scoped[0];
  if (!ev) return "";
  state.selectedEventId = ev.id;
  const stageIdx = Math.max(0, Math.min(3, Number(ev.stage ?? 0)));
  const canStage = can(user, "dashboard", "stage");
  const stageNames = t("stages");
  const hints = t("stageHints");
  const pts = [{ x: 165, y: 46 }, { x: 355, y: 63 }, { x: 545, y: 63 }, { x: 735, y: 46 }];
  const solidSeg = stageIdx === 0 ? `M36 22 Q100 38 ${pts[0].x} ${pts[0].y}`
    : stageIdx === 1 ? `M36 22 Q180 54 ${pts[1].x} ${pts[1].y}`
      : stageIdx === 2 ? `M36 22 Q290 68 ${pts[2].x} ${pts[2].y}`
        : `M36 22 Q450 86 864 22`;

  return `
  <section class="garland-card">
    <div class="area-filter-bar" role="group" aria-label="Filter event garland by area">
      <span class="area-filter-label">${ICONS.pin} ${esc(t("filterByArea"))}</span>
      <button class="area-chip ${activeArea === "All" ? "active" : ""}" data-area-filter="All" type="button">
        ${esc(t("allAreas"))} <span>${scoped.length}</span>
      </button>
      ${areas.map(area => {
        const cnt = scoped.filter(e => e.location === area).length;
        return `<button class="area-chip ${activeArea === area ? "active" : ""}" data-area-filter="${esc(area)}" type="button">${esc(area)} <span>${cnt}</span></button>`;
      }).join("")}
    </div>
    <div class="garland-meta">
      <div class="garland-meta-chips">
        <span>${ICONS.calendar} ${esc(ev.date)}</span>
        <span>${ICONS.pin} ${esc(ev.location)}</span>
        <span>${ICONS.users} ${esc(ev.guests)} guests</span>
        ${can(user, "finance", "view") ? `<span>${fmtINR(ev.budget)}</span>` : ""}
      </div>
      <div class="garland-controls">
        <select class="garland-event-select" id="garlandAreaSelect" aria-label="Filter by area">
          <option value="All" ${activeArea === "All" ? "selected" : ""}>${esc(t("allAreas"))}</option>
          ${areas.map(a => `<option value="${esc(a)}" ${activeArea === a ? "selected" : ""}>${esc(a)}</option>`).join("")}
        </select>
        <select class="garland-event-select" id="garlandEventSelect" aria-label="Select event for garland">
          ${filteredEvents.map(e => `<option value="${esc(e.id)}" ${e.id === ev.id ? "selected" : ""}>${esc(e.name)}</option>`).join("")}
        </select>
      </div>
    </div>
    <div class="garland-head">
      <div>
        <h2>${esc(t("garlandTitle"))}</h2>
        <p>${esc(t("garlandDesc"))}${canStage ? " Click any stage to update progress." : " View-only stage tracker for your role."}</p>
      </div>
      <span class="stage-counter"><i></i>${stageIdx + 1} of 4 stages</span>
    </div>
    <svg class="garland-svg" viewBox="0 0 900 94" role="img" aria-label="Event progress garland at stage ${stageIdx + 1} of 4">
      <path d="M36 22 Q450 88 864 22" stroke="var(--garland-cord-inactive)" stroke-width="2.5" stroke-dasharray="7 6" fill="none"/>
      <path d="${solidSeg}" stroke="#1F6B45" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      <path d="M36 22 C18 32 16 54 26 62 C36 52 40 34 36 22Z" fill="#1F6B45"/>
      <circle cx="36" cy="22" r="5" fill="#B3261E"/>
      <path d="M864 22 C882 32 884 54 874 62 C864 52 860 34 864 22Z" fill="#1F6B45"/>
      <circle cx="864" cy="22" r="5" fill="#B3261E"/>
      <path d="M260 56 C254 68 256 76 260 80 C264 76 266 68 260 56Z" fill="${stageIdx >= 1 ? "#1F6B45" : "#D9CEBC"}"/>
      <path d="M450 66 C444 78 446 86 450 90 C454 86 456 78 450 66Z" fill="${stageIdx >= 2 ? "#1F6B45" : "#D9CEBC"}"/>
      <path d="M640 56 C634 68 636 76 640 80 C644 76 646 68 640 56Z" fill="${stageIdx >= 3 ? "#1F6B45" : "#D9CEBC"}"/>
      ${pts.map((p, i) => marigoldFlowerSVG(p.x, p.y, i < stageIdx ? "done" : i === stageIdx ? "current" : "upcoming")).join("")}
    </svg>
    <div class="stage-grid">
      ${stageNames.map((label, i) => {
        const cls = i < stageIdx ? "done" : i === stageIdx ? "current" : "upcoming";
        const hint = i < stageIdx ? hints.done : i === stageIdx ? hints.current : hints.upcoming;
        const ico = i < stageIdx ? "✓" : i === stageIdx ? "◷" : "○";
        return `<button class="stage-card ${cls}" data-stage-idx="${i}" ${canStage ? "" : "disabled"} type="button">
          <div class="stage-card-title"><span class="st-ico">${ico}</span> ${esc(label)}</div>
          <small>${esc(hint)}</small>
        </button>`;
      }).join("")}
    </div>
  </section>`;
}

/* =========================================================================
   6. SIDEBAR, TOPBAR, NOTIFICATIONS (RBAC-FILTERED)
   ========================================================================= */
function renderSidebar() {
  const user = getCurrentUser();
  if (!user) return;
  const grp = LOGIN_GROUPS[user.group] || LOGIN_GROUPS.admin_backend;
  const navLabels = t("nav");

  const allowedModules = MODULES.filter(m => canAccessModule(user, m.id));
  if (user.roleId === "field_team") {
    // Keep Assigned Tasks first, followed by Visit Management only
    allowedModules.sort((a, b) => (a.id === "tasks" ? -1 : b.id === "tasks" ? 1 : 0));
  }
  const govAlerts = scopeRecords(user, "government", state.government).filter(g => g.status === "Clarification needed" || g.status === "Pending").length;
  const openTasks = scopeRecords(user, "tasks", state.tasks).filter(x => x.status !== "Completed").length;
  const pendingVendors = scopeRecords(user, "vendors", state.vendors).filter(v => v.status === "Pending" || v.status === "Returned").length;

  const grpPill = document.getElementById("sidebarGroupPill");
  if (user.roleId === "field_team") {
    grpPill.hidden = true;
  } else {
    grpPill.hidden = false;
    document.getElementById("sidebarGroupLabel").textContent = grp.title;
  }
  const topBadge = document.getElementById("topGroupBadge");
  topBadge.className = "group-badge-top " + (grp.badgeClass || "");
  document.getElementById("topGroupLabel").textContent = `${ROLE_LABELS[user.roleId]}${user.roleId === "government_official" ? " · " + user.department : ""}`;

  document.getElementById("navigation").innerHTML = allowedModules.map(m => {
    let label = navLabels[m.id];
    if (user.roleId === "field_team" && m.id === "tasks") label = state.lang === "te" ? "కేటాయించిన పనులు" : "Assigned Tasks";
    if (user.roleId === "field_team" && m.id === "field") label = state.lang === "te" ? "విజిట్ నిర్వహణ" : "Visit Management";
    const badge = m.id === "government" && govAlerts ? `<span class="nav-badge">${govAlerts}</span>`
      : m.id === "tasks" && openTasks ? `<span class="nav-badge">${openTasks}</span>`
        : m.id === "vendors" && user.roleId === "backend_team" && pendingVendors ? `<span class="nav-badge">${pendingVendors}</span>` : "";
    return `<button class="nav-link ${currentPage === m.id ? "active" : ""}" data-page="${m.id}" type="button">
      <span class="nav-icon" style="--icon-color:${m.color}">${m.icon}</span>
      <span class="nav-label">${esc(label)}</span>${badge}
    </button>`;
  }).join("");
  document.querySelectorAll(".nav-link").forEach(b => b.addEventListener("click", () => go(b.dataset.page)));

  const shownName = (state.session && state.session.displayName) || user.name;
  const initials = (shownName || "PA").split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
  document.getElementById("sidebarAvatar").textContent = initials;
  document.getElementById("sidebarUserName").textContent = shownName;
  document.getElementById("sidebarUserRole").textContent = user.roleId === "field_team" ? "" : ROLE_LABELS[user.roleId];

  /* Mobile bottom bar contains ONLY authorized shortcuts */
  const quick = allowedModules.slice(0, 4).map(m => ({
    id: m.id,
    label: m.id === "dashboard" ? "Home" : m.id === "government" ? "Approvals" : m.id === "field" ? "Visits" : m.id.charAt(0).toUpperCase() + m.id.slice(1),
    icon: m.icon
  }));
  quick.push({ id: "more", label: "Menu", icon: ICONS.menu });
  document.getElementById("mobileBottomBar").innerHTML = quick.map(q =>
    `<button class="mbar-btn ${currentPage === q.id ? "active" : ""}" data-mbar="${q.id}" type="button">${q.icon}<span>${esc(q.label)}</span></button>`
  ).join("");
  document.querySelectorAll("[data-mbar]").forEach(btn => btn.addEventListener("click", () => {
    if (btn.dataset.mbar === "more") toggleSidebar(true);
    else go(btn.dataset.mbar);
  }));
}

function applyStaticI18n() {
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.getElementById("langLabel").textContent = state.lang === "en" ? "తెలుగు" : "English";
}

function renderNotifs() {
  const user = getCurrentUser();
  const visible = user ? state.notifications.filter(n => n.group === "all" || n.group === user.group || user.roleId === "master_admin") : [];
  const unread = visible.filter(n => n.unread).length;
  const badge = document.getElementById("notifCount");
  badge.textContent = unread;
  badge.hidden = unread === 0;
  document.getElementById("notifList").innerHTML = visible.length
    ? visible.map(n => `<button class="notif-item ${n.unread ? "unread" : ""}" data-notif="${esc(n.id)}" type="button">
        <i class="notif-dot"></i><div><b>${esc(n.title)}</b><small>${esc(n.sub)}</small></div>
      </button>`).join("")
    : `<div class="empty">No notifications for your role.</div>`;
  document.querySelectorAll("[data-notif]").forEach(el => el.addEventListener("click", () => {
    const n = state.notifications.find(x => x.id === el.dataset.notif);
    if (n) {
      n.unread = false;
      saveState();
      renderNotifs();
      document.getElementById("notifPopover").hidden = true;
      go(canAccessModule(user, n.target) ? n.target : "dashboard");
    }
  }));
}

/* =========================================================================
   7. ROLE-SPECIFIC STATS & DASHBOARDS
   ========================================================================= */
function statCardsFromList(list) {
  return `<section class="grid stats">${list.map(s => `
    <article class="stat">
      <div class="stat-top"><span class="stat-label">${esc(s[0])}</span><span class="stat-icon">${s[3]}</span></div>
      <div class="stat-value">${esc(s[1])}</div>
      <div class="stat-foot ${s[4]}">${esc(s[2])}</div>
    </article>`).join("")}</section>`;
}

function computeStats(id, user) {
  const evs = scopeRecords(user, "events", state.events);
  const vnds = scopeRecords(user, "vendors", state.vendors);
  const govs = scopeRecords(user, "government", state.government);
  const flds = scopeRecords(user, "field", state.fieldUpdates);
  const tsks = scopeRecords(user, "tasks", state.tasks);
  const fins = scopeRecords(user, "finance", state.finance);
  const usrs = scopeRecords(user, "users", state.users);

  if (id === "events") return [
    ["Scoped Events", evs.length, "In your jurisdiction", ICONS.events, ""],
    ["Confirmed / Done", evs.filter(e => e.stage >= 2).length, "Stage 3 or 4", ICONS.check, ""],
    ["In Review", evs.filter(e => e.stage === 1).length, "Quotes received", ICONS.clock, "orange"],
    ["Submitted", evs.filter(e => e.stage === 0).length, "Awaiting quotes", ICONS.alert, "red"]
  ];
  if (id === "vendors") return [
    ["Queue Vendors", vnds.length, "Assigned scope", ICONS.vendors, ""],
    ["Verified", vnds.filter(v => v.status === "Verified").length, "Activated accounts", ICONS.check, ""],
    ["Pending Review", vnds.filter(v => v.status === "Pending").length, "Awaiting verification", ICONS.clock, "orange"],
    ["Returned / Rejected", vnds.filter(v => v.status === "Returned" || v.status === "Rejected").length, "Correction / closed", ICONS.xCircle, "red"]
  ];
  if (id === "government") return [
    ["Dept. Requests", govs.length, "Routed to your scope", ICONS.government, ""],
    ["Approved", govs.filter(g => g.status === "Approved").length, "Permissions granted", ICONS.check, ""],
    ["Pending", govs.filter(g => g.status === "Pending").length, "Awaiting decision", ICONS.clock, "orange"],
    ["Clarifications", govs.filter(g => g.status === "Clarification needed").length, "Follow-up required", ICONS.alert, "red"]
  ];
  if (id === "field") return [
    ["My Visit Logs", flds.length, "Permitted records", ICONS.field, ""],
    ["Total Visits", flds.reduce((a, b) => a + Number(b.visits || 0), 0), "Vendors & customers", ICONS.users, ""],
    ["GPS Tagged", flds.filter(f => f.gps).length, "With coordinates", ICONS.pin, ""],
    ["Issues Flagged", flds.filter(f => f.alert).length, "Reported to admin", ICONS.alert, "orange"]
  ];
  if (id === "live") return [
    ["Tracked Streams", state.liveItems.length, "Live checkpoints", ICONS.live, ""],
    ["Active", state.liveItems.filter(l => l.status === "Active").length, "Running on track", ICONS.check, ""],
    ["Delayed", state.liveItems.filter(l => l.status === "Delayed").length, "Needs attention", ICONS.clock, "orange"],
    ["Completed", state.liveItems.filter(l => l.status === "Completed").length, "Signed off", ICONS.reports, ""]
  ];
  if (id === "finance") {
    const total = fins.reduce((a, f) => a + Number(f.amount || 0), 0);
    const settled = fins.filter(f => f.status === "Success" || f.status === "Completed").reduce((a, f) => a + Number(f.amount || 0), 0);
    const pending = fins.filter(f => f.status === "Pending").reduce((a, f) => a + Number(f.amount || 0), 0);
    return [
      ["Total Volume", fmtINR(total), `${fins.length} records`, ICONS.finance, ""],
      ["Settled", fmtINR(settled), "Completed payments", ICONS.check, ""],
      ["Pending", fmtINR(pending), "Awaiting clearance", ICONS.clock, "orange"],
      ["Refunds", fmtINR(fins.filter(f => f.type === "Refund").reduce((a, f) => a + Number(f.amount || 0), 0)), "Processed refunds", ICONS.reports, ""]
    ];
  }
  if (id === "tasks") return [
    ["Assigned Tasks", tsks.length, "Visible in your scope", ICONS.tasks, ""],
    ["Pending", tsks.filter(x => x.status === "Pending").length, "Awaiting action", ICONS.clock, "orange"],
    ["In Progress", tsks.filter(x => x.status === "In Progress").length, "Active work", ICONS.live, ""],
    ["Completed", tsks.filter(x => x.status === "Completed").length, "Closed items", ICONS.check, ""]
  ];
  if (id === "reports") return [
    ["Events Export", evs.length, can(user, "events", "view") ? "Available" : "Restricted", ICONS.events, ""],
    ["Vendors Export", vnds.length, can(user, "vendors", "view") ? "Available" : "Restricted", ICONS.vendors, ""],
    ["Govt. Export", govs.length, can(user, "government", "view") ? "Available" : "Restricted", ICONS.government, ""],
    ["Finance Export", fins.length, can(user, "finance", "view") ? "Available" : "Restricted", ICONS.finance, ""]
  ];
  return [
    ["Managed Users", usrs.length, "In your RBAC scope", ICONS.users, ""],
    ["Active Accounts", usrs.filter(u => u.active).length, "Enabled access", ICONS.check, ""],
    ["Roles Active", new Set(usrs.map(u => u.roleId)).size, "Across 3 groups", ICONS.admin, "orange"],
    ["Audit Entries", state.auditLogs.length, "Includes denied tries", ICONS.reports, ""]
  ];
}

function roleScopeBannerHTML(user) {
  const p = getPolicy(user);
  const grp = LOGIN_GROUPS[user.group];
  return `<div class="role-scope-banner">
    <div><b>${esc(grp.title)} → ${esc(p.label)}:</b> ${esc(p.scopeSummary)}</div>
    <span class="gps-pill" style="background:var(--bg-surface);color:var(--navy);border-color:var(--border-strong)">Scope: ${esc(user.roleId === "government_official" ? user.department : user.region)}</span>
  </div>`;
}

function renderDashboard(user) {
  // Dedicated Role-Specific Dashboards for each group & role
  if (user.roleId === "backend_team") return renderBackendDashboard(user);
  if (user.roleId === "government_official") return renderGovOfficialDashboard(user);
  if (user.roleId === "department_head" || user.roleId === "association_head") return renderGovernanceDashboard(user);
  if (user.roleId === "field_team") return renderFieldDashboard(user);
  return renderExecutiveDashboard(user);
}

function renderExecutiveDashboard(user) {
  const filteredEvents = getFilteredDashboardEvents(user);
  const filteredNames = new Set(filteredEvents.map(e => e.name));
  const areaActive = state.selectedArea && state.selectedArea !== "All" && getDashboardAreas(user).includes(state.selectedArea);
  const govScoped = scopeRecords(user, "government", state.government);
  const alerts = govScoped.filter(g => g.status !== "Approved" && (!areaActive || filteredNames.has(g.event))).slice(0, 4);
  const regions = ["NTR District", "Vijayawada", "Mangalagiri", "Ibrahimpatnam"];
  const regionScores = regions.map(r => {
    const eCnt = state.events.filter(e => e.location.includes(r)).length;
    const fSum = state.fieldUpdates.filter(f => f.location.includes(r)).reduce((a, b) => a + Number(b.visits || 0), 0);
    return [r, Math.min(100, 35 + eCnt * 22 + fSum * 2)];
  });
  const trendDays = [
    { d: "Mon", e: 40, v: 28 }, { d: "Tue", e: 54, v: 36 }, { d: "Wed", e: 48, v: 32 },
    { d: "Thu", e: 66, v: 46 }, { d: "Fri", e: 74, v: 54 },
    { d: "Sat", e: Math.min(96, 62 + state.events.length * 5), v: Math.min(82, 42 + state.vendors.length * 6) }
  ];
  const stats = [
    ["Total Events", filteredEvents.length, areaActive ? `Filtered: ${state.selectedArea}` : "Active in workspace", ICONS.events, ""],
    ["Verified Vendors", state.vendors.filter(v => v.status === "Verified").length, `${state.vendors.length} registered total`, ICONS.vendors, ""],
    ["Dept. Approvals", govScoped.filter(g => g.status === "Approved").length, `${govScoped.filter(g => g.status !== "Approved").length} awaiting action`, ICONS.government, "orange"],
    ["Field Visits", state.fieldUpdates.reduce((s, f) => s + Number(f.visits || 0), 0), `${state.fieldUpdates.length} team logs`, ICONS.field, ""]
  ];

  return `
    ${roleScopeBannerHTML(user)}
    ${buildGarlandCard(user)}
    ${statCardsFromList(stats)}
    <div class="grid content-grid">
      <section class="panel">
        <div class="panel-head">
          <div class="panel-title-group"><span class="panel-title-ico">${ICONS.shieldAlert}</span><h2>${esc(t("permissionAlerts"))}</h2></div>
          <button class="link-btn" data-nav-jump="government" type="button">${esc(t("trackAll"))}</button>
        </div>
        <div class="alert-list">
          ${alerts.length ? alerts.map(a => `<button class="alert-card" data-open-gov="${esc(a.id)}" type="button">
            <div><b>${esc(a.department)}</b><span class="status ${statusClass(a.status)}">${esc(a.status)}</span></div>
            <small>${esc(a.event)}</small></button>`).join("") : `<div class="empty">All department permissions approved!</div>`}
        </div>
      </section>
      <section class="panel">
        <div class="panel-head">
          <div class="panel-title-group"><span class="panel-title-ico green">${ICONS.events}</span><h2>${esc(t("upcomingEvents"))}</h2></div>
          <button class="link-btn" data-nav-jump="events" type="button">${ICONS.finance} ${esc(t("budgetView"))}</button>
        </div>
        <div class="upcoming-list">
          ${filteredEvents.slice(0, 4).map(ev => `<button class="upcoming-row" data-open-event="${esc(ev.id)}" type="button">
            <div><b>${esc(ev.name)}</b><span class="status ${statusClass(ev.status)}">${esc(ev.status)}</span>
              <div class="upcoming-meta">${esc(ev.date)} · ${esc(ev.location)}</div></div>
            <div class="upcoming-amt"><strong>${fmtINR(ev.budget)}</strong><small>${ev.quotes ? `${ev.quotes} quote${ev.quotes > 1 ? "s" : ""}` : "No quotes yet"}</small></div>
          </button>`).join("")}
        </div>
      </section>
    </div>
    <div class="grid content-grid" style="margin-top:16px">
      <section class="panel chart-wrap">
        <div class="panel-head"><h2>${esc(t("eventTrend"))}</h2><span class="muted">Hover bars for values</span></div>
        <div class="chart-tooltip" id="chartTooltip"></div>
        <div class="chart">${trendDays.map(x => `<div class="bar-group" data-tip="${esc(x.d)}: ${x.e} events · ${x.v} vendor updates">
          <div class="bar" style="height:${x.e}%"></div><div class="bar alt" style="height:${x.v}%"></div><span class="bar-label">${esc(x.d)}</span></div>`).join("")}</div>
        <div class="legend"><span><i class="key"></i>Events</span><span><i class="key orange"></i>Vendors</span></div>
      </section>
      <section class="panel">
        <div class="panel-head"><h2>${esc(t("regionOverview"))}</h2><span class="muted">Live index</span></div>
        <div class="region-list">${regionScores.map(x => `<div class="region-row"><span>${esc(x[0])}</span><div class="track"><div class="fill" style="width:${x[1]}%"></div></div><b>${x[1]}%</b></div>`).join("")}</div>
      </section>
    </div>
    <section class="panel" style="margin-top:16px">
      <div class="panel-head"><h2>${esc(t("recentActivities"))}</h2><button class="link-btn" data-nav-jump="admin" type="button">Audit logs →</button></div>
      <div class="activity-list">${state.auditLogs.slice(0, 6).map(a => `<div class="activity"><i class="activity-dot"></i><div><strong class="${a.denied ? "audit-denied" : ""}">${esc(a.text)}</strong><small>${esc(a.actor)} (${esc(a.role)}) · ${esc(a.time)}</small></div></div>`).join("")}</div>
    </section>`;
}

function renderBackendDashboard(user) {
  const queue = scopeRecords(user, "vendors", state.vendors);
  const myTasks = scopeRecords(user, "tasks", state.tasks);
  return `
    ${roleScopeBannerHTML(user)}
    ${statCardsFromList([
      ["Assigned Queue", queue.length, "Vendors to manage", ICONS.vendors, ""],
      ["Verified Vendors", queue.filter(v => v.status === "Verified").length, "Activated accounts", ICONS.check, ""],
      ["Pending Docs", queue.filter(v => v.status === "Pending").length, "Needs verification", ICONS.clock, "orange"],
      ["Returned", queue.filter(v => v.status === "Returned").length, "Correction requested", ICONS.alert, "red"]
    ])}
    <div class="grid content-grid">
      <section class="panel">
        <div class="panel-head"><h2>Assigned verification queue</h2><button class="link-btn" data-nav-jump="vendors" type="button">Open full queue →</button></div>
        <div class="report-list">
          ${queue.length ? queue.map(v => `<div class="report-row">
            <div><b>${esc(v.name)} · ${esc(v.category)}</b><small>${esc(v.docs.join(", "))}</small></div>
            <div class="btn-row-wrap"><span class="status ${statusClass(v.status)}">${esc(v.status)}</span>
              <button class="action" data-open-vendor="${esc(v.id)}" type="button">Verify</button></div>
          </div>`).join("") : `<div class="empty">No vendors assigned.</div>`}
        </div>
      </section>
      <section class="panel">
        <div class="panel-head"><h2>My verification tasks</h2><button class="link-btn" data-nav-jump="tasks" type="button">All tasks →</button></div>
        <div class="report-list">
          ${myTasks.length ? myTasks.map(x => `<div class="report-row">
            <div><b>${esc(x.title)}</b><small>Priority: ${esc(x.priority)}</small></div>
            <button class="action" data-open-task="${esc(x.id)}" type="button">${esc(x.status)}</button>
          </div>`).join("") : `<div class="empty">No assigned tasks.</div>`}
        </div>
      </section>
    </div>`;
}

function renderGovOfficialDashboard(user) {
  const deptApps = scopeRecords(user, "government", state.government);
  const myTasks = scopeRecords(user, "tasks", state.tasks);
  return `
    ${roleScopeBannerHTML(user)}
    ${buildGarlandCard(user)}
    ${statCardsFromList([
      ["Routed Applications", deptApps.length, user.department, ICONS.government, ""],
      ["Approved", deptApps.filter(g => g.status === "Approved").length, "Cleared in jurisdiction", ICONS.check, ""],
      ["Pending Review", deptApps.filter(g => g.status === "Pending").length, "Awaiting decision", ICONS.clock, "orange"],
      ["Clarifications", deptApps.filter(g => g.status === "Clarification needed").length, "Applicant follow-up", ICONS.alert, "red"]
    ])}
    <div class="grid content-grid">
      <section class="panel">
        <div class="panel-head"><h2>Department decision queue</h2><button class="link-btn" data-nav-jump="government" type="button">Open approvals →</button></div>
        <div class="alert-list">
          ${deptApps.length ? deptApps.map(g => `<button class="alert-card" data-open-gov="${esc(g.id)}" type="button">
            <div><b>${esc(g.event)}</b><span class="status ${statusClass(g.status)}">${esc(g.status)}</span></div>
            <small>${g.nocDocs.length} NOC doc(s)</small>
          </button>`).join("") : `<div class="empty">No applications routed to ${esc(user.department)}.</div>`}
        </div>
      </section>
      <section class="panel">
        <div class="panel-head"><h2>Assigned department tasks</h2></div>
        <div class="report-list">
          ${myTasks.length ? myTasks.map(x => `<div class="report-row">
            <div><b>${esc(x.title)}</b><small>${esc(x.priority)} priority</small></div>
            <button class="action" data-open-task="${esc(x.id)}" type="button">${esc(x.status)}</button>
          </div>`).join("") : `<div class="empty">No pending tasks.</div>`}
        </div>
      </section>
    </div>`;
}

function renderGovernanceDashboard(user) {
  const govs = scopeRecords(user, "government", state.government);
  const escalated = govs.filter(g => g.escalated || g.status === "Clarification needed");
  const depts = [...new Set(govs.map(g => g.department))];
  return `
    ${roleScopeBannerHTML(user)}
    <div class="info-note">Governance safeguard: Statutory approval decisions are append-only. Use "Add Governance Note / Escalation" to coordinate without overwriting prior officer decisions.</div>
    ${buildGarlandCard(user)}
    ${statCardsFromList([
      ["Applications Tracked", govs.length, "Oversight scope", ICONS.government, ""],
      ["Approved", govs.filter(g => g.status === "Approved").length, "Completed NOCs", ICONS.check, ""],
      ["Escalations", escalated.length, "Attention needed", ICONS.alert, "red"],
      ["Departments", depts.length, "Connected offices", ICONS.users, ""]
    ])}
    <div class="grid content-grid">
      <section class="panel">
        <div class="panel-head"><h2>Escalated &amp; pending cases</h2><button class="link-btn" data-nav-jump="government" type="button">Review all →</button></div>
        <div class="alert-list">
          ${escalated.length ? escalated.map(g => `<button class="alert-card" data-open-gov="${esc(g.id)}" type="button">
            <div><b>${esc(g.department)}</b><span class="status ${statusClass(g.status)}">${esc(g.status)}</span></div>
            <small>${esc(g.event)} · ${g.decisionHistory.length} decision log(s)</small>
          </button>`).join("") : `<div class="empty">No escalated applications.</div>`}
        </div>
      </section>
      <section class="panel">
        <div class="panel-head"><h2>Department throughput</h2><span class="muted">Completion rate</span></div>
        <div class="region-list">
          ${depts.map(d => {
            const sub = govs.filter(g => g.department === d);
            const pct = sub.length ? Math.round((sub.filter(g => g.status === "Approved").length / sub.length) * 100) : 0;
            return `<div class="region-row"><span>${esc(d.split("/")[0].trim().slice(0, 15))}</span><div class="track"><div class="fill" style="width:${pct}%"></div></div><b>${pct}%</b></div>`;
          }).join("")}
        </div>
      </section>
    </div>`;
}

function renderFieldDashboard(user) {
  const myTasks = scopeRecords(user, "tasks", state.tasks);
  const myVisits = scopeRecords(user, "field", state.fieldUpdates);
  return `
    ${roleScopeBannerHTML(user)}
    ${statCardsFromList([
      ["Assigned Tasks", myTasks.length, "Your field queue", ICONS.tasks, ""],
      ["Visits Logged", myVisits.reduce((a, b) => a + Number(b.visits || 0), 0), `${myVisits.length} visit entries`, ICONS.field, ""],
      ["GPS Check-ins", myVisits.filter(f => f.gps).length, "Permitted coordinates", ICONS.pin, ""],
      ["Issues Reported", myVisits.filter(f => f.alert).length, "Sent to Admin", ICONS.alert, "orange"]
    ])}
    <div class="grid content-grid">
      <section class="panel">
        <div class="panel-head"><h2>Assigned tasks</h2><button class="link-btn" data-nav-jump="tasks" type="button">Manage tasks →</button></div>
        <div class="report-list">
          ${myTasks.length ? myTasks.map(x => `<div class="report-row">
            <div><b>${esc(x.title)}</b><small>${esc(x.priority)} priority · ${esc(x.owner)}</small></div>
            <button class="action" data-open-task="${esc(x.id)}" type="button">${esc(x.status)}</button>
          </div>`).join("") : `<div class="empty">No tasks assigned.</div>`}
        </div>
      </section>
      <section class="panel">
        <div class="panel-head"><h2>Quick field actions</h2></div>
        <div class="form-grid">
          <button class="primary" data-quick-create="field" type="button" style="justify-content:center">${ICONS.camera} Log Visit (GPS + Photo Evidence)</button>
          <button class="secondary" id="quickReportIssueBtn" type="button" style="justify-content:center">${ICONS.alert} Report Operational Issue to Admin</button>
        </div>
        <div style="margin-top:16px">
          <h2 style="font-size:13px;margin:0 0 10px">Recent visits</h2>
          <div class="report-list">
            ${myVisits.slice(0, 3).map(f => `<div class="report-row">
              <div><b>${esc(f.location)} · ${esc(f.visitType)}</b><small>${f.gps ? `GPS: ${esc(f.gps)}` : "No GPS"} · ${esc(f.time)}</small></div>
              <button class="action" data-open-field="${esc(f.id)}" type="button">View</button>
            </div>`).join("")}
          </div>
        </div>
      </section>
    </div>`;
}

/* =========================================================================
   8. MODULE PAGES (RBAC & DATA-SCOPED)
   ========================================================================= */
function renderEvents(user) {
  const filters = ["All", "Submitted", "Quotes received", "Confirmed", "Completed", "Pending"];
  const f = activeFilters.events;
  const rows = scopeRecords(user, "events", state.events).filter(e =>
    (f === "All" || e.status === f) && matchSearch(`${e.name} ${e.location} ${e.date} ${e.status}`)
  );
  const canEdit = can(user, "events", "edit");
  return `
    ${statCardsFromList(computeStats("events", user))}
    <section class="panel">
      <div class="panel-head"><h2>Event applications</h2><span class="muted">${rows.length} in scope</span></div>
      <div class="pills">${filters.map(x => `<button class="pill ${f === x ? "active" : ""}" data-filter-events="${esc(x)}" type="button">${esc(x)}</button>`).join("")}</div>
      ${rows.length ? `<div class="table-wrap"><table>
        <thead><tr><th>Event</th><th>Location</th><th>Date</th>${can(user, "finance", "view") ? "<th>Budget</th>" : ""}<th>Stage</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>${rows.map(e => `<tr>
          <td><span class="row-title">${esc(e.name)}</span><span class="row-sub">${esc(e.guests)} guests · ${esc(e.quotes)} quotes</span></td>
          <td>${esc(e.location)}</td><td>${esc(e.date)}</td>
          ${can(user, "finance", "view") ? `<td><strong>${fmtINR(e.budget)}</strong></td>` : ""}
          <td>${e.stage + 1}/4</td>
          <td><span class="status ${statusClass(e.status)}">${esc(e.status)}</span></td>
          <td><button class="action" data-open-event="${esc(e.id)}" type="button">${canEdit ? "Manage" : "View"}</button></td>
        </tr>`).join("")}</tbody></table></div>` : `<div class="empty">${esc(t("noMatches"))}</div>`}
    </section>`;
}

function renderVendors(user) {
  const filters = ["All", "Verified", "Pending", "Returned", "Rejected"];
  const f = activeFilters.vendors;
  const rows = scopeRecords(user, "vendors", state.vendors).filter(v =>
    (f === "All" || v.status === f) && matchSearch(`${v.name} ${v.category} ${v.location} ${v.status}`)
  );
  return `
    ${statCardsFromList(computeStats("vendors", user))}
    <section class="panel">
      <div class="panel-head"><h2>${user.roleId === "backend_team" ? "Assigned vendor verification queue" : "Vendor directory"}</h2><span class="muted">${rows.length} shown</span></div>
      <div class="pills">${filters.map(x => `<button class="pill ${f === x ? "active" : ""}" data-filter-vendors="${esc(x)}" type="button">${esc(x)}</button>`).join("")}</div>
      ${rows.length ? `<div class="table-wrap"><table>
        <thead><tr><th>Vendor</th><th>Category</th><th>Region</th><th>Documents</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>${rows.map(v => `<tr>
          <td><span class="row-title">${esc(v.name)}</span><span class="row-sub">${esc(v.phone || "")}</span></td>
          <td>${esc(v.category)}</td><td>${esc(v.location)}</td>
          <td><span class="row-sub">${esc((v.docs || []).length)} doc(s)</span></td>
          <td><span class="status ${statusClass(v.status)}">${esc(v.status)}</span></td>
          <td><button class="action" data-open-vendor="${esc(v.id)}" type="button">${can(user, "vendors", "verify") ? "Review" : "View"}</button></td>
        </tr>`).join("")}</tbody></table></div>` : `<div class="empty">${esc(t("noMatches"))}</div>`}
    </section>`;
}

function renderGovernment(user) {
  const filters = ["All", "Approved", "Pending", "Clarification needed"];
  const f = activeFilters.government;
  const rows = scopeRecords(user, "government", state.government).filter(g =>
    (f === "All" || g.status === f) && matchSearch(`${g.event} ${g.department} ${g.priority} ${g.status}`)
  );
  return `
    ${statCardsFromList(computeStats("government", user))}
    ${user.roleId === "department_head" || user.roleId === "association_head" ? `<div class="info-note">Read-only decision history: Prior officer approvals/rejections are locked and cannot be silently overwritten.</div>` : ""}
    <section class="panel">
      <div class="panel-head"><h2>Department permission tracking</h2><span class="muted">${rows.length} shown</span></div>
      <div class="pills">${filters.map(x => `<button class="pill ${f === x ? "active" : ""}" data-filter-gov="${esc(x)}" type="button">${esc(x)}</button>`).join("")}</div>
      ${rows.length ? `<div class="table-wrap"><table>
        <thead><tr><th>Event</th><th>Department</th><th>Priority</th><th>NOC Docs</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>${rows.map(g => `<tr>
          <td><span class="row-title">${esc(g.event)}</span><span class="row-sub">${esc(g.notes || "")}</span></td>
          <td>${esc(g.department)}</td>
          <td><span class="priority-pill ${priorityClass(g.priority)}">${esc(g.priority)}</span></td>
          <td>${(g.nocDocs || []).length} file(s)</td>
          <td><span class="status ${statusClass(g.status)}">${esc(g.status)}</span></td>
          <td><button class="action" data-open-gov="${esc(g.id)}" type="button">${can(user, "government", "approve") ? "Decide" : "Inspect"}</button></td>
        </tr>`).join("")}</tbody></table></div>` : `<div class="empty">${esc(t("noMatches"))}</div>`}
    </section>`;
}

function renderField(user) {
  const coords = { "Vijayawada": [34, 42], "Mangalagiri": [52, 66], "Ibrahimpatnam": [24, 28], "NTR District": [74, 34], "Powerpet": [68, 62] };
  const scoped = scopeRecords(user, "field", state.fieldUpdates);
  const rows = scoped.filter(f => matchSearch(`${f.team} ${f.location} ${f.note} ${f.visitType}`));
  return `
    ${statCardsFromList(computeStats("field", user))}
    <div class="grid content-grid">
      <section class="panel">
        <div class="panel-head"><h2>Regional visit map</h2><span class="muted">Click marker to inspect</span></div>
        <div class="field-map">
          <svg viewBox="0 0 400 220" style="position:absolute;inset:0;width:100%;height:100%;opacity:0.45" aria-hidden="true">
            <path d="M20 180 Q130 90 220 120 T385 45" stroke="#1F6B45" stroke-width="1.6" stroke-dasharray="5 5" fill="none"/>
            <circle cx="136" cy="92" r="54" stroke="#1F6B45" stroke-width="1" fill="none" opacity="0.25"/>
            <circle cx="296" cy="75" r="46" stroke="#102552" stroke-width="1" fill="none" opacity="0.2"/>
          </svg>
          ${scoped.map((f, idx) => {
            const p = coords[f.location] || [25 + idx * 18, 35 + (idx % 2) * 32];
            return `<button class="map-node ${f.alert ? "alert" : ""}" style="left:${p[0]}%;top:${p[1]}%" data-open-field="${esc(f.id)}" type="button"><i></i>${esc(f.location)} (${esc(f.visits)})</button>`;
          }).join("")}
        </div>
      </section>
      <section class="panel">
        <div class="panel-head"><h2>Visit logs &amp; evidence</h2>
          ${can(user, "field", "reportIssue") ? `<button class="link-btn" id="quickReportIssueBtn" type="button">+ Report issue</button>` : `<span class="muted">${rows.length} logged</span>`}
        </div>
        <div class="report-list">
          ${rows.length ? rows.map(f => `<div class="report-row">
            <div style="display:flex;gap:10px;align-items:center;min-width:0">
              ${f.photoData ? `<img class="evidence-thumb" src="${f.photoData}" alt="Field evidence">` : ""}
              <div><b>${esc(f.team)} · ${esc(f.location)} (${esc(f.visitType)})</b>
                <small>${esc(f.note)} · ${f.gps ? `GPS ${esc(f.gps)}` : "No GPS"} · ${esc(f.time)}</small></div>
            </div>
            <button class="action" data-open-field="${esc(f.id)}" type="button">${f.alert ? "Alert" : "View"}</button>
          </div>`).join("") : `<div class="empty">${esc(t("noMatches"))}</div>`}
        </div>
      </section>
    </div>`;
}

function renderLive(user) {
  const total = Math.max(1, state.liveItems.length);
  const activeCnt = state.liveItems.filter(l => l.status === "Active").length;
  const delayCnt = state.liveItems.filter(l => l.status === "Delayed").length;
  const doneCnt = state.liveItems.filter(l => l.status === "Completed").length;
  const pA = Math.round((activeCnt / total) * 100);
  const pD = Math.round((delayCnt / total) * 100);
  const pC = Math.max(0, 100 - pA - pD);
  const rows = state.liveItems.filter(l => matchSearch(`${l.name} ${l.location} ${l.status} ${l.update}`));
  return `
    ${statCardsFromList(computeStats("live", user))}
    <div class="grid content-grid">
      <section class="panel">
        <div class="panel-head"><h2>Live readiness distribution</h2><span class="muted">Auto-calculated</span></div>
        <div class="donut-wrap">
          <div class="donut" style="background:conic-gradient(var(--green) 0 ${pA}%, var(--marigold) ${pA}% ${pA + pD}%, var(--turmeric) ${pA + pD}% 100%)">
            <div class="donut-hole"><div><b>${pA}%</b><small>Active</small></div></div>
          </div>
          <div class="donut-legend">
            <span><i class="swatch"></i>Active · ${pA}% (${activeCnt})</span>
            <span><i class="swatch orange"></i>Delayed · ${pD}% (${delayCnt})</span>
            <span><i class="swatch yellow"></i>Completed · ${pC}% (${doneCnt})</span>
          </div>
        </div>
      </section>
      <section class="panel">
        <div class="panel-head"><h2>Live activity feed</h2><span class="muted">${can(user, "live", "edit") ? "Click to update" : "Read-only"}</span></div>
        <div class="report-list">
          ${rows.length ? rows.map(l => `<div class="report-row">
            <div><b>${esc(l.name)}</b><small>${esc(l.update)} · ${esc(l.time)}</small></div>
            <button class="action" data-open-live="${esc(l.id)}" type="button">${esc(l.status)}</button>
          </div>`).join("") : `<div class="empty">${esc(t("noMatches"))}</div>`}
        </div>
      </section>
    </div>`;
}

function renderFinance(user) {
  const tab = activeFilters.financeTab;
  const rows = scopeRecords(user, "finance", state.finance).filter(f => matchSearch(`${f.date} ${f.event} ${f.type} ${f.status}`));
  let body = "";
  if (tab === "Transactions") {
    body = rows.length ? `<div class="table-wrap"><table>
      <thead><tr><th>Date</th><th>Event / Vendor</th><th>Type</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
      <tbody>${rows.map(f => `<tr>
        <td>${esc(f.date)}</td><td><span class="row-title">${esc(f.event)}</span></td><td>${esc(f.type)}</td>
        <td><strong>${fmtINR(f.amount)}</strong></td>
        <td><span class="status ${statusClass(f.status)}">${esc(f.status)}</span></td>
        <td><button class="action" data-open-fin="${esc(f.id)}" type="button">${can(user, "finance", "edit") ? "Manage" : "View"}</button></td>
      </tr>`).join("")}</tbody></table></div>` : `<div class="empty">${esc(t("noMatches"))}</div>`;
  } else if (tab === "Reports") {
    const byType = {};
    rows.forEach(f => { byType[f.type] = (byType[f.type] || 0) + Number(f.amount || 0); });
    body = `<div class="report-list">${Object.entries(byType).map(([k, v]) => `<div class="report-row"><div><b>${esc(k)}</b><small>Category total</small></div><strong>${fmtINR(v)}</strong></div>`).join("")}</div>`;
  } else {
    body = `<div class="report-list">${rows.map(f => `<div class="report-row">
      <div><b>INV-${esc(f.id.slice(-4).toUpperCase())} · ${esc(f.event)}</b><small>${esc(f.date)} · ${fmtINR(f.amount)}</small></div>
      <button class="action" data-csv-invoice="${esc(f.id)}" type="button">${ICONS.download} Receipt CSV</button>
    </div>`).join("")}</div>`;
  }
  return `
    <div class="notice">⚠ Restricted financial workspace. ${user.roleId === "master_admin" ? "Master Admin override enabled." : "Associate Admin cannot delete or override settled transactions."}</div>
    ${statCardsFromList(computeStats("finance", user))}
    <section class="panel">
      <div class="panel-head"><h2>Financial activity</h2><button class="link-btn" data-export-csv="finance" type="button">Export CSV →</button></div>
      <div class="pills">${["Transactions", "Reports", "Invoices"].map(x => `<button class="pill ${tab === x ? "active" : ""}" data-fin-tab="${esc(x)}" type="button">${esc(x)}</button>`).join("")}</div>
      ${body}
    </section>`;
}

function renderTasks(user) {
  const scope = activeFilters.tasksScope;
  const baseRows = scopeRecords(user, "tasks", state.tasks);
  const rows = baseRows.filter(x => (scope === "All Tasks" || x.scope === scope) && matchSearch(`${x.title} ${x.owner} ${x.priority} ${x.status}`));
  return `
    ${statCardsFromList(computeStats("tasks", user))}
    <section class="panel">
      <div class="panel-head"><h2>${user.roleId === "field_team" ? "Assigned field tasks" : "Task overview"}</h2>
        ${can(user, "tasks", "reportIssue") ? `<button class="link-btn" id="quickReportIssueBtn" type="button">+ Report issue</button>` : `<span class="muted">${rows.length} shown</span>`}
      </div>
      <div class="pills">${["All Tasks", "My Tasks", "Team Tasks"].map(x => `<button class="pill ${scope === x ? "active" : ""}" data-task-scope="${esc(x)}" type="button">${esc(x)}</button>`).join("")}</div>
      ${rows.length ? `<div class="table-wrap"><table>
        <thead><tr><th>Task title</th><th>Owner</th><th>Priority</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>${rows.map(x => `<tr>
          <td><span class="row-title">${esc(x.title)}</span><span class="row-sub">${esc(x.department)} · ${esc(x.scope)}</span></td>
          <td>${esc(x.owner)}</td>
          <td><span class="priority-pill ${priorityClass(x.priority)}">${esc(x.priority)}</span></td>
          <td><span class="status ${statusClass(x.status)}">${esc(x.status)}</span></td>
          <td><button class="action" data-open-task="${esc(x.id)}" type="button">Update</button></td>
        </tr>`).join("")}</tbody></table></div>` : `<div class="empty">${esc(t("noMatches"))}</div>`}
    </section>`;
}

function renderReports(user) {
  const weekly = (state.weeklyReports || []).filter(r => matchSearch(`${r.period} ${r.preparedBy} ${r.status}`));
  const monthly = (state.monthlyReports || []).filter(r => matchSearch(`${r.period} ${r.preparedBy} ${r.status}`));
  const wkTotal = weekly.reduce((s, r) => s + Number(r.collections || 0), 0);
  const moTotal = monthly.reduce((s, r) => s + Number(r.collections || 0), 0);
  return `
    ${statCardsFromList([
      ["Weekly Reports", weekly.length, "December 2026 weeks", ICONS.reports, ""],
      ["Monthly Reports", monthly.length, "Sep–Dec 2026", ICONS.calendar, ""],
      ["Weekly Volume", fmtINR(wkTotal), "Across 4 weeks", ICONS.finance, ""],
      ["Monthly Volume", fmtINR(moTotal), "4-month total", ICONS.check, ""]
    ])}
    <div class="grid" style="gap:16px">
      <section class="panel">
        <div class="panel-head">
          <h2>Weekly Report</h2>
          <button class="action" data-export-period="weekly" type="button">${ICONS.download} Export CSV</button>
        </div>
        ${weekly.length ? `<div class="table-wrap"><table>
          <thead><tr><th>Period</th><th>Events</th><th>Vendors</th><th>Approvals</th><th>Visits</th><th>Collections</th><th>Status</th></tr></thead>
          <tbody>${weekly.map(r => `<tr>
            <td><span class="row-title">${esc(r.period)}</span><span class="row-sub">Prepared by ${esc(r.preparedBy)}</span></td>
            <td>${r.eventsReviewed}</td>
            <td>${r.vendorsVerified}</td>
            <td>${r.approvalsCleared}</td>
            <td>${r.fieldVisits}</td>
            <td><strong>${fmtINR(r.collections)}</strong></td>
            <td><span class="status ${statusClass(r.status)}">${esc(r.status)}</span></td>
          </tr>`).join("")}</tbody></table></div>` : `<div class="empty">${esc(t("noMatches"))}</div>`}
      </section>

      <section class="panel">
        <div class="panel-head">
          <h2>Monthly Report</h2>
          <button class="action" data-export-period="monthly" type="button">${ICONS.download} Export CSV</button>
        </div>
        ${monthly.length ? `<div class="table-wrap"><table>
          <thead><tr><th>Period</th><th>Events</th><th>Vendors</th><th>Approvals</th><th>Visits</th><th>Collections</th><th>Status</th></tr></thead>
          <tbody>${monthly.map(r => `<tr>
            <td><span class="row-title">${esc(r.period)}</span><span class="row-sub">Prepared by ${esc(r.preparedBy)}</span></td>
            <td>${r.eventsReviewed}</td>
            <td>${r.vendorsVerified}</td>
            <td>${r.approvalsCleared}</td>
            <td>${r.fieldVisits}</td>
            <td><strong>${fmtINR(r.collections)}</strong></td>
            <td><span class="status ${statusClass(r.status)}">${esc(r.status)}</span></td>
          </tr>`).join("")}</tbody></table></div>` : `<div class="empty">${esc(t("noMatches"))}</div>`}
      </section>
    </div>`;
}

function renderAdmin(user) {
  const managedUsers = scopeRecords(user, "users", state.users)
    .filter(u => matchSearch(`${u.name} ${u.role} ${u.department}`));

  // Group people by Department
  const byDept = {};
  managedUsers.forEach(u => {
    const dept = u.department || "General";
    if (!byDept[dept]) byDept[dept] = [];
    byDept[dept].push(u);
  });

  return `
    ${statCardsFromList([
      ["Total Users", managedUsers.length, "All accounts", ICONS.users, ""],
      ["Active Users", managedUsers.filter(u => u.active).length, "Enabled access", ICONS.check, ""],
      ["Departments", Object.keys(byDept).length, "With assigned members", ICONS.government, "orange"],
      ["Audit Entries", state.auditLogs.length, "Recorded actions", ICONS.reports, ""]
    ])}
    <section class="panel" style="margin-bottom:16px">
      <div class="panel-head"><h2>User management</h2><span class="muted">Name &amp; Role</span></div>
      ${managedUsers.length ? `<div class="table-wrap"><table>
        <thead><tr><th>Name</th><th>Role</th><th style="text-align:right">Status</th></tr></thead>
        <tbody>
          ${managedUsers.map(u => `<tr>
            <td><span class="row-title">${esc(u.name)}</span></td>
            <td>${esc(u.role)}</td>
            <td style="text-align:right">
              <button class="switch ${u.active ? "on" : ""}" data-toggle-user="${esc(u.id)}" role="switch" aria-checked="${u.active}" aria-label="Toggle ${esc(u.name)}" ${canModifyRecord(user, "admin", "toggle", u) ? "" : "disabled"} type="button"><i></i></button>
            </td>
          </tr>`).join("")}
        </tbody></table></div>` : `<div class="empty">${esc(t("noMatches"))}</div>`}
    </section>

    <section class="panel">
      <div class="panel-head"><h2>People by Department</h2><span class="muted">${Object.keys(byDept).length} departments</span></div>
      <div class="dir-grid">
        ${Object.entries(byDept).map(([dept, members]) => `
          <div class="dir-card">
            <div class="dir-card-head"><b>${esc(dept)}</b><span class="dir-count">${members.length}</span></div>
            <div class="member-chips">
              ${members.map(u => `<div class="member-chip"><b>${esc(u.name)}</b><span>${esc(u.role)}</span></div>`).join("")}
            </div>
          </div>`).join("")}
      </div>
    </section>

    <section class="panel" style="margin-top:16px">
      <div class="panel-head"><h2>Activity log</h2><span class="muted">${state.auditLogs.length} entries</span></div>
      <div class="activity-list" style="max-height:220px;overflow-y:auto">
        ${state.auditLogs.map(a => `<div class="activity"><i class="activity-dot"></i><div><strong class="${a.denied ? "audit-denied" : ""}">${esc(a.text)}</strong><small>${esc(a.actor)} · ${esc(a.time)}</small></div></div>`).join("")}
      </div>
    </section>`;
}

function renderAccessDenied(user, attemptedModule) {
  return `
    <div class="access-denied-card">
      <div class="access-denied-ico">${ICONS.lock}</div>
      <h2>Access Restricted</h2>
      <p>Your account (<b>${esc(user.name)}</b> · ${esc(ROLE_LABELS[user.roleId])}) does not have permission to open <b>${esc(attemptedModule)}</b>. This attempt has been recorded in the security audit log.</p>
      <button class="primary" id="returnDashboardBtn" type="button">Return to My Dashboard</button>
    </div>
  `;
}

/* =========================================================================
   9. ROUTING, URL HASH GUARD, & PAGE BINDING
   ========================================================================= */
function matchSearch(haystack) {
  if (!searchQuery.trim()) return true;
  return haystack.toLowerCase().includes(searchQuery.trim().toLowerCase());
}

function go(id, preserveSearch = false) {
  const user = getCurrentUser();
  if (!user) { showLoginGateway(); return; }

  const target = MODULES.some(m => m.id === id) ? id : "dashboard";
  if (!preserveSearch) searchQuery = "";
  if (window.location.hash !== "#" + target) {
    try { history.replaceState(null, "", "#" + target); }
    catch { try { window.location.hash = target; } catch {} }
  }

  if (!canAccessModule(user, target)) {
    addAudit(`URL/ROUTE BLOCKED · Attempted #${target}`, true);
    saveState();
    currentPage = target;
    document.getElementById("mainContent").innerHTML = renderAccessDenied(user, target);
    document.getElementById("returnDashboardBtn").addEventListener("click", () => go(getPolicy(user).landing || "dashboard"));
    renderSidebar();
    toggleSidebar(false);
    return;
  }

  currentPage = target;
  let title = t("nav")[currentPage];
  if (user.roleId === "field_team" && currentPage === "tasks") title = state.lang === "te" ? "కేటాయించిన పనులు" : "Assigned Tasks";
  if (user.roleId === "field_team" && currentPage === "field") title = state.lang === "te" ? "విజిట్ నిర్వహణ" : "Visit Management";

  const canCreate = can(user, currentPage, "create") || (currentPage === "reports" && can(user, "reports", "export"));
  const newLabel = canCreate ? t("newBtn")[currentPage] : "";

  document.getElementById("mainContent").innerHTML = `
    <div class="page-head">
      <div>
        <div class="eyebrow">AiMarkVent / ${esc(LOGIN_GROUPS[user.group].title)}</div>
        <h1>${esc(title)}</h1>
        <p class="subhead">${esc(t("desc")[currentPage])}</p>
      </div>
      <div class="head-tools">
        <div class="search-wrap">
          ${ICONS.search}
          <input class="search" id="globalSearch" value="${esc(searchQuery)}" placeholder="${esc(t("searchPlaceholder"))}" aria-label="Search this section">
          <button class="search-clear ${searchQuery ? "show" : ""}" id="searchClearBtn" aria-label="Clear search" type="button">×</button>
        </div>
        ${newLabel ? `<button class="primary" id="primaryActionBtn" type="button">${currentPage === "reports" ? ICONS.download : ICONS.plus} ${esc(newLabel)}</button>` : ""}
      </div>
    </div>
    ${currentPage === "dashboard" ? renderDashboard(user)
      : currentPage === "events" ? renderEvents(user)
      : currentPage === "vendors" ? renderVendors(user)
      : currentPage === "government" ? renderGovernment(user)
      : currentPage === "field" ? renderField(user)
      : currentPage === "live" ? renderLive(user)
      : currentPage === "finance" ? renderFinance(user)
      : currentPage === "tasks" ? renderTasks(user)
      : currentPage === "reports" ? renderReports(user)
      : renderAdmin(user)}
    <div class="footer">AiMarkVent Internal Management Portal · NTR District Pilot · RBAC Demo Workspace</div>
  `;

  renderSidebar();
  bindPageHandlers(user);
  toggleSidebar(false);
}

function bindPageHandlers(user) {
  const s = document.getElementById("globalSearch");
  const clearBtn = document.getElementById("searchClearBtn");
  if (s) {
    s.addEventListener("input", () => {
      searchQuery = s.value;
      clearBtn.classList.toggle("show", Boolean(searchQuery));
      if (currentPage !== "dashboard" && currentPage !== "reports") {
        const pos = s.selectionStart;
        go(currentPage, true);
        const s2 = document.getElementById("globalSearch");
        if (s2) { s2.focus(); s2.setSelectionRange(pos, pos); }
      }
    });
  }
  if (clearBtn) clearBtn.addEventListener("click", () => { searchQuery = ""; go(currentPage, true); });

  const primary = document.getElementById("primaryActionBtn");
  if (primary) primary.addEventListener("click", () => {
    if (currentPage === "reports") {
      const firstMod = ["events", "vendors", "government", "field", "finance", "tasks"].find(k => canAccessModule(user, k));
      if (firstMod) exportCSV(firstMod);
    } else if (requireAuth(currentPage, "create")) {
      openCreateModal(currentPage);
    }
  });

  document.querySelectorAll("[data-quick-create]").forEach(b => b.addEventListener("click", () => {
    if (requireAuth(b.dataset.quickCreate, "create")) openCreateModal(b.dataset.quickCreate);
  }));
  const issueBtn = document.getElementById("quickReportIssueBtn");
  if (issueBtn) issueBtn.addEventListener("click", openIssueReportModal);

  document.querySelectorAll("[data-nav-jump]").forEach(b => b.addEventListener("click", () => go(b.dataset.navJump)));

  /* Garland area filter & stage controls */
  const setDashboardArea = area => {
    state.selectedArea = area;
    const scoped = getScopedEvents(user);
    const pool = area === "All" ? scoped : scoped.filter(e => e.location === area);
    if (pool.length && !pool.some(e => e.id === state.selectedEventId)) state.selectedEventId = pool[0].id;
    saveState(); go("dashboard", true);
  };
  document.querySelectorAll("[data-area-filter]").forEach(btn => btn.addEventListener("click", () => setDashboardArea(btn.dataset.areaFilter)));
  const areaSel = document.getElementById("garlandAreaSelect");
  if (areaSel) areaSel.addEventListener("change", () => setDashboardArea(areaSel.value));
  const gSel = document.getElementById("garlandEventSelect");
  if (gSel) gSel.addEventListener("change", () => { state.selectedEventId = gSel.value; saveState(); go("dashboard", true); });

  document.querySelectorAll("[data-stage-idx]").forEach(btn => btn.addEventListener("click", () => {
    if (!requireAuth("dashboard", "stage")) return;
    const ev = state.events.find(e => e.id === state.selectedEventId) || state.events[0];
    if (!ev) return;
    const labels = ["Submitted", "Quotes received", "Confirmed", "Completed"];
    ev.stage = Number(btn.dataset.stageIdx);
    ev.status = labels[ev.stage];
    addAudit(`Garland stage updated · ${ev.name} → ${ev.status}`);
    addNotif("Event stage updated", `${ev.name} moved to ${ev.status}`, "events", "admin_backend");
    saveState(); go("dashboard", true); toast(`${ev.name}: ${ev.status}`);
  }));

  const tip = document.getElementById("chartTooltip");
  document.querySelectorAll(".bar-group").forEach(bg => {
    bg.addEventListener("mouseenter", () => { if (tip) { tip.textContent = bg.dataset.tip; tip.classList.add("show"); } });
    bg.addEventListener("mouseleave", () => { if (tip) tip.classList.remove("show"); });
  });

  document.querySelectorAll("[data-filter-events]").forEach(b => b.addEventListener("click", () => { activeFilters.events = b.dataset.filterEvents; go("events", true); }));
  document.querySelectorAll("[data-filter-vendors]").forEach(b => b.addEventListener("click", () => { activeFilters.vendors = b.dataset.filterVendors; go("vendors", true); }));
  document.querySelectorAll("[data-filter-gov]").forEach(b => b.addEventListener("click", () => { activeFilters.government = b.dataset.filterGov; go("government", true); }));
  document.querySelectorAll("[data-fin-tab]").forEach(b => b.addEventListener("click", () => { activeFilters.financeTab = b.dataset.finTab; go("finance", true); }));
  document.querySelectorAll("[data-task-scope]").forEach(b => b.addEventListener("click", () => { activeFilters.tasksScope = b.dataset.taskScope; go("tasks", true); }));

  document.querySelectorAll("[data-open-event]").forEach(b => b.addEventListener("click", () => openEventModal(b.dataset.openEvent)));
  document.querySelectorAll("[data-open-vendor]").forEach(b => b.addEventListener("click", () => openVendorModal(b.dataset.openVendor)));
  document.querySelectorAll("[data-open-gov]").forEach(b => b.addEventListener("click", () => openGovModal(b.dataset.openGov)));
  document.querySelectorAll("[data-open-field]").forEach(b => b.addEventListener("click", () => openFieldModal(b.dataset.openField)));
  document.querySelectorAll("[data-open-live]").forEach(b => b.addEventListener("click", () => openLiveModal(b.dataset.openLive)));
  document.querySelectorAll("[data-open-fin]").forEach(b => b.addEventListener("click", () => openFinanceModal(b.dataset.openFin)));
  document.querySelectorAll("[data-open-task]").forEach(b => b.addEventListener("click", () => openTaskModal(b.dataset.openTask)));

  document.querySelectorAll("[data-toggle-user]").forEach(b => b.addEventListener("click", () => {
    const target = state.users.find(x => x.id === b.dataset.toggleUser);
    if (!target || !requireAuth("admin", "toggle", target)) return;
    target.active = !target.active;
    addAudit(`User access ${target.active ? "enabled" : "paused"} · ${target.name} (${target.role})`);
    saveState(); go("admin", true); toast(`${target.name} ${target.active ? "activated" : "deactivated"}`);
  }));

  document.querySelectorAll("[data-export-period]").forEach(b => b.addEventListener("click", () => {
    if (!requireAuth("reports", "export")) return;
    const period = b.dataset.exportPeriod;
    const list = period === "monthly" ? state.monthlyReports : state.weeklyReports;
    if (!list || !list.length) return toast("No report rows to export", "warn");
    const keys = Object.keys(list[0]);
    const file = `aimarkvent-${period}-report.csv`;
    downloadCSV(file, [keys, ...list.map(r => keys.map(k => r[k]))]);
    addAudit(`CSV exported · ${file}`);
    saveState(); toast(`Downloaded ${file}`);
  }));
  document.querySelectorAll("[data-export-csv]").forEach(b => b.addEventListener("click", () => exportCSV(b.dataset.exportCsv)));
  document.querySelectorAll("[data-csv-invoice]").forEach(b => b.addEventListener("click", () => {
    if (!requireAuth("finance", "export")) return;
    const f = state.finance.find(x => x.id === b.dataset.csvInvoice);
    if (f) { downloadCSV(`invoice-${f.id}.csv`, [Object.keys(f), Object.values(f)]); addAudit(`Invoice exported · ${f.event}`); saveState(); }
  }));
  const customBtn = document.getElementById("runCustomExportBtn");
  if (customBtn) customBtn.addEventListener("click", () => exportCSV(document.getElementById("repCat").value, document.getElementById("repFrom").value.trim()));
}

/* =========================================================================
   10. MODALS (RBAC-GATED, APPEND-ONLY DECISIONS, GPS + PHOTO EVIDENCE)
   ========================================================================= */
function openModal(title, bodyHTML, footHTML) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = bodyHTML;
  document.getElementById("modalFoot").innerHTML = footHTML;
  document.getElementById("modalBackdrop").hidden = false;
}
function closeModal() { document.getElementById("modalBackdrop").hidden = true; }

function openEventModal(id) {
  const user = getCurrentUser();
  const ev = state.events.find(x => x.id === id);
  if (!ev || !requireAuth("events", "view", ev)) return;
  const canEdit = canModifyRecord(user, "events", "edit", ev);
  const canDel = canModifyRecord(user, "events", "delete", ev);
  openModal(ev.name, `
    <dl class="detail-kv">
      <dt>Location</dt><dd>${esc(ev.location)}</dd>
      <dt>Date</dt><dd>${esc(ev.date)}</dd>
      ${can(user, "finance", "view") ? `<dt>Budget</dt><dd>${fmtINR(ev.budget)}</dd>` : ""}
      <dt>Guests</dt><dd>${esc(ev.guests)}</dd>
      <dt>Status</dt><dd><span class="status ${statusClass(ev.status)}">${esc(ev.status)}</span></dd>
    </dl>
    <div class="form-grid">
      <div class="field"><label for="mEvStage">Garland stage</label>
        <select class="filter" id="mEvStage" ${canEdit ? "" : "disabled"}>
          <option value="0" ${ev.stage === 0 ? "selected" : ""}>1 · Submitted</option>
          <option value="1" ${ev.stage === 1 ? "selected" : ""}>2 · Quotes received</option>
          <option value="2" ${ev.stage === 2 ? "selected" : ""}>3 · Confirmed</option>
          <option value="3" ${ev.stage === 3 ? "selected" : ""}>4 · Completed</option>
        </select>
      </div>
      <div class="field"><label for="mEvNotes">Internal notes</label><textarea class="filter" id="mEvNotes" ${canEdit ? "" : "disabled"}>${esc(ev.notes || "")}</textarea></div>
    </div>`,
    `${canDel ? `<button class="danger-btn" id="mDelBtn" type="button">Delete</button>` : ""}
     <div class="modal-foot-right">
       <button class="secondary" onclick="closeModal()" type="button">Close</button>
       ${canEdit ? `<button class="primary" id="mSaveBtn" type="button">Save update</button>` : ""}
     </div>`
  );
  if (canEdit) document.getElementById("mSaveBtn").onclick = () => {
    if (!requireAuth("events", "edit", ev)) return;
    const labels = ["Submitted", "Quotes received", "Confirmed", "Completed"];
    ev.stage = Number(document.getElementById("mEvStage").value);
    ev.status = labels[ev.stage];
    ev.notes = document.getElementById("mEvNotes").value.trim();
    addAudit(`Event updated · ${ev.name} → ${ev.status}`);
    saveState(); closeModal(); go(currentPage, true); toast("Event updated");
  };
  if (canDel) document.getElementById("mDelBtn").onclick = () => {
    if (!requireAuth("events", "delete", ev)) return;
    state.events = state.events.filter(x => x.id !== id);
    addAudit(`Event deleted · ${ev.name}`);
    saveState(); closeModal(); go(currentPage, true); toast("Event deleted", "warn");
  };
}

function openVendorModal(id) {
  const user = getCurrentUser();
  const v = state.vendors.find(x => x.id === id);
  if (!v || !requireAuth("vendors", "view", v)) return;
  const canVerify = canModifyRecord(user, "vendors", "verify", v);
  const canReturn = canModifyRecord(user, "vendors", "return", v);
  const canReject = canModifyRecord(user, "vendors", "reject", v);
  const canDel = canModifyRecord(user, "vendors", "delete", v);
  const statuses = ["Pending"];
  if (canVerify) statuses.unshift("Verified");
  if (canReturn) statuses.push("Returned");
  if (canReject) statuses.push("Rejected");
  if (!statuses.includes(v.status)) statuses.push(v.status);

  openModal(v.name, `
    <dl class="detail-kv">
      <dt>Category</dt><dd>${esc(v.category)}</dd>
      <dt>Region</dt><dd>${esc(v.location)}</dd>
      <dt>Assigned Queue</dt><dd>${esc(v.assignedTo)}</dd>
      <dt>Phone</dt><dd>${esc(v.phone || "—")}</dd>
      <dt>Documents</dt><dd>${esc((v.docs || []).join(", "))}</dd>
    </dl>
    <div class="form-grid">
      <div class="field"><label for="mVndStatus">Verification decision</label>
        <select class="filter" id="mVndStatus" ${(canVerify || canReturn) ? "" : "disabled"}>
          ${statuses.map(s => `<option ${v.status === s ? "selected" : ""}>${s}</option>`).join("")}
        </select>
      </div>
      <div class="field"><label for="mVndNote">Verification note</label><textarea class="filter" id="mVndNote" ${(canVerify || canReturn) ? "" : "disabled"}>${esc(v.notes || "")}</textarea></div>
    </div>`,
    `${canDel ? `<button class="danger-btn" id="mDelBtn" type="button">Delete</button>` : ""}
     <div class="modal-foot-right">
       <button class="secondary" onclick="closeModal()" type="button">Close</button>
       ${(canVerify || canReturn) ? `<button class="primary" id="mSaveBtn" type="button">Save status</button>` : ""}
     </div>`
  );
  if (canVerify || canReturn) document.getElementById("mSaveBtn").onclick = () => {
    const next = document.getElementById("mVndStatus").value;
    const reqAction = next === "Rejected" ? "reject" : next === "Returned" ? "return" : "verify";
    if (!requireAuth("vendors", reqAction, v)) return;
    v.status = next;
    v.notes = document.getElementById("mVndNote").value.trim();
    addAudit(`Vendor ${next.toLowerCase()} · ${v.name}`);
    saveState(); closeModal(); go(currentPage, true); toast(`${v.name}: ${v.status}`);
  };
  if (canDel) document.getElementById("mDelBtn").onclick = () => {
    if (!requireAuth("vendors", "delete", v)) return;
    state.vendors = state.vendors.filter(x => x.id !== id);
    addAudit(`Vendor deleted · ${v.name}`);
    saveState(); closeModal(); go(currentPage, true); toast("Vendor removed", "warn");
  };
}

function openGovModal(id) {
  const user = getCurrentUser();
  const g = state.government.find(x => x.id === id);
  if (!g || !requireAuth("government", "view", g)) return;
  const canDecide = canModifyRecord(user, "government", "approve", g);
  const canEscalate = canModifyRecord(user, "government", "escalate", g);
  const canDel = canModifyRecord(user, "government", "delete", g);
  const history = g.decisionHistory || [];

  openModal(g.department, `
    <dl class="detail-kv">
      <dt>Event</dt><dd>${esc(g.event)}</dd>
      <dt>Priority</dt><dd><span class="priority-pill ${priorityClass(g.priority)}">${esc(g.priority)}</span></dd>
      <dt>NOC Documents</dt><dd>${esc((g.nocDocs || []).join(", "))}</dd>
      <dt>Status</dt><dd><span class="status ${statusClass(g.status)}">${esc(g.status)}</span></dd>
    </dl>
    <div style="font-size:11px;font-weight:700;color:var(--text-subtle);text-transform:uppercase;letter-spacing:.5px">Immutable decision &amp; governance history</div>
    <div class="decision-timeline">
      ${history.length ? history.map(h => `<div class="decision-entry"><b>${esc(h.action)}</b> — ${esc(h.note || "")}<small>${esc(h.by)} (${esc(h.role)}) · ${esc(h.timestamp)}</small></div>`).join("") : `<div class="muted">No decisions recorded yet.</div>`}
    </div>
    ${canDecide ? `<div class="form-grid">
      <div class="field"><label for="mGovStatus">Record new decision (append-only)</label>
        <select class="filter" id="mGovStatus">
          ${["Approved", "Pending", "Clarification needed", "Rejected"].map(s => `<option ${g.status === s ? "selected" : ""}>${s}</option>`).join("")}
        </select>
      </div>
      <div class="field"><label for="mGovNotes">Officer remarks</label><textarea class="filter" id="mGovNotes" placeholder="Reason or conditions for decision..."></textarea></div>
    </div>` : canEscalate ? `<div class="form-grid">
      <div class="info-note">Prior statutory decisions cannot be overwritten. Add an escalation / coordination note below.</div>
      <div class="field"><label for="mGovEscNote">Governance / escalation note</label><textarea class="filter" id="mGovEscNote" placeholder="Coordination remark for department officer..."></textarea></div>
    </div>` : ""}`,
    `${canDel ? `<button class="danger-btn" id="mDelBtn" type="button">Delete</button>` : ""}
     <div class="modal-foot-right">
       <button class="secondary" onclick="closeModal()" type="button">Close</button>
       ${canDecide ? `<button class="primary" id="mSaveBtn" type="button">Record decision</button>` : ""}
       ${!canDecide && canEscalate ? `<button class="primary" id="mEscBtn" type="button">Log escalation note</button>` : ""}
     </div>`
  );
  if (canDecide) document.getElementById("mSaveBtn").onclick = () => {
    const next = document.getElementById("mGovStatus").value;
    const req = next === "Rejected" ? "reject" : next === "Clarification needed" ? "clarify" : "approve";
    if (!requireAuth("government", req, g)) return;
    const note = document.getElementById("mGovNotes").value.trim() || `Status changed to ${next}`;
    g.status = next;
    g.notes = note;
    g.decisionHistory.unshift({ by: user.name, role: ROLE_LABELS[user.roleId], action: next, note, timestamp: nowStamp() });
    addAudit(`Permission decision · ${g.department} (${g.event}) → ${next}`);
    addNotif(`Permission update: ${g.department}`, `${g.event} · ${next}`, "government", "gov_association");
    saveState(); closeModal(); go(currentPage, true); toast(`Decision recorded: ${next}`);
  };
  if (!canDecide && canEscalate) document.getElementById("mEscBtn").onclick = () => {
    if (!requireAuth("government", "escalate", g)) return;
    const note = document.getElementById("mGovEscNote").value.trim();
    if (!note) return toast("Enter a governance note", "err");
    g.escalated = true;
    g.decisionHistory.unshift({ by: user.name, role: ROLE_LABELS[user.roleId], action: "Escalation note", note, timestamp: nowStamp() });
    addAudit(`Escalation logged · ${g.department} (${g.event})`);
    addNotif("Governance escalation", `${g.department} · ${note}`, "government", "admin_backend");
    saveState(); closeModal(); go(currentPage, true); toast("Escalation note appended");
  };
  if (canDel) document.getElementById("mDelBtn").onclick = () => {
    if (!requireAuth("government", "delete", g)) return;
    state.government = state.government.filter(x => x.id !== id);
    addAudit(`Permission request deleted · ${g.department}`);
    saveState(); closeModal(); go(currentPage, true); toast("Request removed", "warn");
  };
}

function openFieldModal(id) {
  const user = getCurrentUser();
  const f = state.fieldUpdates.find(x => x.id === id);
  if (!f || !requireAuth("field", "view", f)) return;
  const canToggleAlert = can(user, "field", "alert");
  openModal(`${f.team} · ${f.location}`, `
    <dl class="detail-kv">
      <dt>Visit Type</dt><dd>${esc(f.visitType || "Visit")}</dd>
      <dt>Assigned To</dt><dd>${esc(f.assignedTo || f.team)}</dd>
      <dt>GPS Coordinates</dt><dd>${f.gps ? `<span class="gps-pill">${ICONS.pin} ${esc(f.gps)}</span>` : "Not captured"}</dd>
      <dt>Alert Status</dt><dd>${f.alert ? '<span class="status clarification">Flagged to Admin</span>' : '<span class="status approved">Clear</span>'}</dd>
    </dl>
    <p style="font-size:13px;color:var(--text-muted);margin:0 0 8px">${esc(f.note)}</p>
    ${f.photoData ? `<img class="evidence-preview" src="${f.photoData}" alt="Uploaded field evidence">` : (f.photoName ? `<div class="muted">Photo attached: ${esc(f.photoName)}</div>` : "")}`,
    `${canToggleAlert ? `<button class="secondary" id="mToggleAlertBtn" type="button">${f.alert ? "Clear alert" : "Flag alert"}</button>` : ""}
     <div class="modal-foot-right"><button class="primary" onclick="closeModal()" type="button">Done</button></div>`
  );
  if (canToggleAlert) document.getElementById("mToggleAlertBtn").onclick = () => {
    f.alert = !f.alert;
    addAudit(`Field alert ${f.alert ? "raised" : "cleared"} · ${f.location}`);
    saveState(); closeModal(); go(currentPage, true); toast(f.alert ? "Alert flagged" : "Alert cleared");
  };
}

function openLiveModal(id) {
  const user = getCurrentUser();
  const l = state.liveItems.find(x => x.id === id);
  if (!l || !requireAuth("live", "view")) return;
  const canEdit = can(user, "live", "edit");
  openModal(l.name, `
    <div class="form-grid">
      <div class="field"><label for="mLiveStatus">Live status</label>
        <select class="filter" id="mLiveStatus" ${canEdit ? "" : "disabled"}>
          ${["Active", "Delayed", "Completed"].map(s => `<option ${l.status === s ? "selected" : ""}>${s}</option>`).join("")}
        </select>
      </div>
      <div class="field"><label for="mLiveUpd">Status note</label><textarea class="filter" id="mLiveUpd" ${canEdit ? "" : "disabled"}>${esc(l.update)}</textarea></div>
    </div>`,
    `<div class="modal-foot-right"><button class="secondary" onclick="closeModal()" type="button">Close</button>${canEdit ? `<button class="primary" id="mSaveBtn" type="button">Push update</button>` : ""}</div>`
  );
  if (canEdit) document.getElementById("mSaveBtn").onclick = () => {
    if (!requireAuth("live", "edit")) return;
    l.status = document.getElementById("mLiveStatus").value;
    l.update = document.getElementById("mLiveUpd").value.trim();
    l.time = "Just now";
    addAudit(`Live status · ${l.name} → ${l.status}`);
    saveState(); closeModal(); go(currentPage, true); toast(`Updated: ${l.status}`);
  };
}

function openFinanceModal(id) {
  const user = getCurrentUser();
  const f = state.finance.find(x => x.id === id);
  if (!f || !requireAuth("finance", "view", f)) return;
  const canEdit = canModifyRecord(user, "finance", "edit", f);
  const canDel = canModifyRecord(user, "finance", "delete", f);
  openModal(f.event, `
    <dl class="detail-kv"><dt>Date</dt><dd>${esc(f.date)}</dd><dt>Type</dt><dd>${esc(f.type)}</dd><dt>Amount</dt><dd>${fmtINR(f.amount)}</dd></dl>
    <div class="field"><label for="mFinStatus">Settlement status</label>
      <select class="filter" id="mFinStatus" ${canEdit ? "" : "disabled"}>
        ${["Success", "Pending", "Completed", "Rejected"].map(s => `<option ${f.status === s ? "selected" : ""}>${s}</option>`).join("")}
      </select>
    </div>`,
    `${canDel ? `<button class="danger-btn" id="mDelBtn" type="button">Delete</button>` : ""}
     <div class="modal-foot-right"><button class="secondary" onclick="closeModal()" type="button">Close</button>${canEdit ? `<button class="primary" id="mSaveBtn" type="button">Save</button>` : ""}</div>`
  );
  if (canEdit) document.getElementById("mSaveBtn").onclick = () => {
    if (!requireAuth("finance", "edit", f)) return;
    f.status = document.getElementById("mFinStatus").value;
    addAudit(`Transaction updated · ${f.event} → ${f.status}`);
    saveState(); closeModal(); go(currentPage, true); toast("Transaction updated");
  };
  if (canDel) document.getElementById("mDelBtn").onclick = () => {
    if (!requireAuth("finance", "delete", f)) return;
    state.finance = state.finance.filter(x => x.id !== id);
    addAudit(`Transaction deleted · ${f.event}`);
    saveState(); closeModal(); go(currentPage, true); toast("Transaction deleted", "warn");
  };
}

function openTaskModal(id) {
  const user = getCurrentUser();
  const x = state.tasks.find(t => t.id === id);
  if (!x || !requireAuth("tasks", "view", x)) return;
  const canEdit = canModifyRecord(user, "tasks", "edit", x);
  const canDel = canModifyRecord(user, "tasks", "delete", x);
  openModal(x.title, `
    <dl class="detail-kv"><dt>Owner</dt><dd>${esc(x.owner)}</dd><dt>Department</dt><dd>${esc(x.department)}</dd></dl>
    <div class="form-grid">
      <div class="field"><label for="mTaskStatus">Task status</label>
        <select class="filter" id="mTaskStatus" ${canEdit ? "" : "disabled"}>
          ${["Pending", "In Progress", "Completed"].map(s => `<option ${x.status === s ? "selected" : ""}>${s}</option>`).join("")}
        </select>
      </div>
      <div class="field"><label for="mTaskPrio">Priority</label>
        <select class="filter" id="mTaskPrio" ${canEdit ? "" : "disabled"}>
          ${["High", "Medium", "Low"].map(s => `<option ${x.priority === s ? "selected" : ""}>${s}</option>`).join("")}
        </select>
      </div>
    </div>`,
    `${canDel ? `<button class="danger-btn" id="mDelBtn" type="button">Delete</button>` : ""}
     <div class="modal-foot-right"><button class="secondary" onclick="closeModal()" type="button">Close</button>${canEdit ? `<button class="primary" id="mSaveBtn" type="button">Update task</button>` : ""}</div>`
  );
  if (canEdit) document.getElementById("mSaveBtn").onclick = () => {
    if (!requireAuth("tasks", "edit", x)) return;
    x.status = document.getElementById("mTaskStatus").value;
    x.priority = document.getElementById("mTaskPrio").value;
    addAudit(`Task updated · ${x.title} → ${x.status}`);
    saveState(); closeModal(); go(currentPage, true); toast("Task updated");
  };
  if (canDel) document.getElementById("mDelBtn").onclick = () => {
    if (!requireAuth("tasks", "delete", x)) return;
    state.tasks = state.tasks.filter(t => t.id !== id);
    addAudit(`Task deleted · ${x.title}`);
    saveState(); closeModal(); go(currentPage, true); toast("Task deleted", "warn");
  };
}

function openIssueReportModal() {
  const user = getCurrentUser();
  if (!user) return;
  openModal("Report operational issue to Admin", `
    <div class="form-grid">
      <div class="field"><label for="issLoc">Location</label>
        <select class="filter" id="issLoc"><option>Ibrahimpatnam</option><option>Vijayawada</option><option>Mangalagiri</option><option>NTR District</option></select>
      </div>
      <div class="field"><label for="issDesc">Issue details</label><textarea class="filter" id="issDesc" placeholder="Describe the issue observed on site..."></textarea></div>
    </div>`,
    `<div class="modal-foot-right"><button class="secondary" onclick="closeModal()" type="button">Cancel</button><button class="primary" id="issSendBtn" type="button">Send to Administration</button></div>`);
  document.getElementById("issSendBtn").onclick = () => {
    const note = document.getElementById("issDesc").value.trim();
    if (!note) return toast("Please describe the issue", "err");
    const loc = document.getElementById("issLoc").value;
    state.fieldUpdates.unshift({ id: uid("fld"), team: user.team || "Field Operations", assignedTo: user.name, location: loc, visitType: "Issue Report", visits: 1, gps: "", photoName: "", photoData: "", note, time: "Just now", alert: true });
    addNotif("Operational issue reported", `${user.name} · ${loc}: ${note.slice(0, 60)}`, "field", "admin_backend");
    addAudit(`Operational issue escalated · ${loc}`);
    saveState(); closeModal(); go(currentPage, true); toast("Issue sent to Administration");
  };
}

/* Create Modals (Note: Create Event remains intentionally removed!) */
function openCreateModal(kind) {
  const user = getCurrentUser();
  if (!requireAuth(kind, "create")) return;

  if (kind === "vendors") {
    openModal("Register new vendor", `
      <div class="form-grid">
        <div class="field"><label for="cVName">Vendor name</label><input class="filter" id="cVName" placeholder="e.g. Sri Lakshmi Decor"></div>
        <div class="form-row-2">
          <div class="field"><label for="cVCat">Category</label><select class="filter" id="cVCat"><option>Decor</option><option>Catering</option><option>Audio</option><option>Lighting</option><option>Rentals</option></select></div>
          <div class="field"><label for="cVLoc">Region</label><select class="filter" id="cVLoc"><option>Vijayawada</option><option>Mangalagiri</option><option>Ibrahimpatnam</option><option>NTR District</option></select></div>
        </div>
        <div class="field"><label for="cVPhone">Phone</label><input class="filter" id="cVPhone" placeholder="98480-XXXXX"></div>
      </div>`,
      `<div class="modal-foot-right"><button class="secondary" onclick="closeModal()" type="button">Cancel</button><button class="primary" id="cSave" type="button">Add vendor</button></div>`);
    document.getElementById("cSave").onclick = () => {
      const name = document.getElementById("cVName").value.trim();
      if (!name) return toast("Please enter a vendor name", "err");
      state.vendors.unshift({ id: uid("vnd"), name, category: document.getElementById("cVCat").value, location: document.getElementById("cVLoc").value, rating: 4.5, status: "Pending", phone: document.getElementById("cVPhone").value.trim() || "—", assignedTo: "Ramesh Varma", docs: ["KYC Document (Pending)"], notes: "Queued for Backend Team verification." });
      addAudit(`Vendor registered · ${name}`);
      saveState(); closeModal(); go("vendors", true); toast("Vendor added to verification queue");
    };
  } else if (kind === "government") {
    openModal("Submit permission request", `
      <div class="form-grid">
        <div class="field"><label for="cGEvent">Event</label><select class="filter" id="cGEvent">${state.events.map(e => `<option>${esc(e.name)}</option>`).join("")}</select></div>
        <div class="field"><label for="cGDept">Department</label><input class="filter" id="cGDept" placeholder="e.g. Police Department"></div>
        <div class="field"><label for="cGPrio">Priority</label><select class="filter" id="cGPrio"><option>High</option><option selected>Medium</option><option>Low</option></select></div>
      </div>`,
      `<div class="modal-foot-right"><button class="secondary" onclick="closeModal()" type="button">Cancel</button><button class="primary" id="cSave" type="button">Submit request</button></div>`);
    document.getElementById("cSave").onclick = () => {
      const department = document.getElementById("cGDept").value.trim();
      if (!department) return toast("Please enter a department", "err");
      state.government.unshift({ id: uid("gov"), event: document.getElementById("cGEvent").value, region: "NTR District", department, priority: document.getElementById("cGPrio").value, status: "Pending", escalated: false, nocDocs: ["Application_Packet.pdf"], notes: "Routed for review.", decisionHistory: [] });
      addAudit(`Permission requested · ${department}`);
      saveState(); closeModal(); go("government", true); toast("Permission request submitted");
    };
  } else if (kind === "field") {
    let capturedPhotoData = "";
    let capturedPhotoName = "";
    openModal("Log field visit (GPS & Photo Evidence)", `
      <div class="form-grid">
        <div class="form-row-2">
          <div class="field"><label for="cFType">Visit type</label><select class="filter" id="cFType"><option>Vendor Visit</option><option>Customer Visit</option><option>Onboarding</option><option>Site Check</option></select></div>
          <div class="field"><label for="cFLoc">Location</label><select class="filter" id="cFLoc"><option>${esc(user.region === "NTR District" ? "Vijayawada" : user.region)}</option><option>Vijayawada</option><option>Mangalagiri</option><option>Ibrahimpatnam</option><option>Powerpet</option></select></div>
        </div>
        <div class="field">
          <label for="cFGps">GPS coordinates (optional)</label>
          <div class="btn-row-wrap">
            <input class="filter" id="cFGps" style="flex:1" placeholder="16.5062, 80.6480">
            <button class="secondary" id="captureGpsBtn" type="button">${ICONS.pin} Capture GPS</button>
          </div>
        </div>
        <div class="field">
          <label for="cFPhoto">Upload photo evidence</label>
          <input class="filter" id="cFPhoto" type="file" accept="image/*">
          <img class="evidence-preview" id="cFPreview" hidden alt="Evidence preview">
        </div>
        <div class="field"><label for="cFNote">Visit notes &amp; observations</label><textarea class="filter" id="cFNote" placeholder="Site readiness, documents seen, issues found..."></textarea></div>
      </div>`,
      `<div class="modal-foot-right"><button class="secondary" onclick="closeModal()" type="button">Cancel</button><button class="primary" id="cSave" type="button">Save visit</button></div>`);

    document.getElementById("captureGpsBtn").onclick = () => {
      const gpsInput = document.getElementById("cFGps");
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          pos => { gpsInput.value = `${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`; toast("GPS location captured"); },
          () => { gpsInput.value = "16.5062, 80.6480"; toast("Demo GPS coordinates inserted", "warn"); },
          { timeout: 3500 }
        );
      } else {
        gpsInput.value = "16.5062, 80.6480";
        toast("Demo GPS coordinates inserted", "warn");
      }
    };
    document.getElementById("cFPhoto").addEventListener("change", e => {
      const file = e.target.files[0];
      if (!file) return;
      if (file.size > 400000) return toast("Image too large for demo storage (<400 KB)", "warn");
      capturedPhotoName = file.name;
      const reader = new FileReader();
      reader.onload = () => {
        capturedPhotoData = reader.result;
        const img = document.getElementById("cFPreview");
        img.src = capturedPhotoData;
        img.hidden = false;
      };
      reader.readAsDataURL(file);
    });
    document.getElementById("cSave").onclick = () => {
      const loc = document.getElementById("cFLoc").value;
      state.fieldUpdates.unshift({
        id: uid("fld"), team: user.team || "Field Operations", assignedTo: user.name, location: loc,
        visitType: document.getElementById("cFType").value, visits: 1,
        gps: document.getElementById("cFGps").value.trim(),
        photoName: capturedPhotoName, photoData: capturedPhotoData,
        note: document.getElementById("cFNote").value.trim() || "Visit logged.",
        time: "Just now", alert: false
      });
      addAudit(`Field visit logged · ${loc} (${document.getElementById("cFType").value})`);
      saveState(); closeModal(); go(currentPage, true); toast("Field visit saved");
    };
  } else if (kind === "finance") {
    openModal("Record financial transaction", `
      <div class="form-grid">
        <div class="field"><label for="cFEvent">Event / Vendor</label><select class="filter" id="cFEvent">${state.events.map(e => `<option>${esc(e.name)}</option>`).join("")}</select></div>
        <div class="form-row-2">
          <div class="field"><label for="cFType">Type</label><select class="filter" id="cFType"><option>Booking Advance</option><option>Vendor Settlement</option><option>Permit Fee</option><option>Refund</option></select></div>
          <div class="field"><label for="cFAmt">Amount (₹)</label><input class="filter" id="cFAmt" type="number" value="25000"></div>
        </div>
        <div class="field"><label for="cFStat">Status</label><select class="filter" id="cFStat"><option>Success</option><option>Pending</option><option>Completed</option></select></div>
      </div>`,
      `<div class="modal-foot-right"><button class="secondary" onclick="closeModal()" type="button">Cancel</button><button class="primary" id="cSave" type="button">Record</button></div>`);
    document.getElementById("cSave").onclick = () => {
      state.finance.unshift({ id: uid("fin"), date: new Date().toISOString().slice(0, 10), event: document.getElementById("cFEvent").value, region: user.region === "All Regions" ? "NTR District" : user.region, type: document.getElementById("cFType").value, amount: Number(document.getElementById("cFAmt").value) || 0, status: document.getElementById("cFStat").value });
      addAudit(`Transaction recorded · ${document.getElementById("cFEvent").value}`);
      saveState(); closeModal(); go("finance", true); toast("Transaction added");
    };
  } else if (kind === "tasks") {
    openModal("Assign internal task", `
      <div class="form-grid">
        <div class="field"><label for="cTTitle">Task title</label><input class="filter" id="cTTitle" placeholder="e.g. Confirm lighting invoice"></div>
        <div class="form-row-2">
          <div class="field"><label for="cTOwner">Assign to</label><select class="filter" id="cTOwner">${state.users.map(u => `<option>${esc(u.name)}</option>`).join("")}</select></div>
          <div class="field"><label for="cTPrio">Priority</label><select class="filter" id="cTPrio"><option>High</option><option selected>Medium</option><option>Low</option></select></div>
        </div>
      </div>`,
      `<div class="modal-foot-right"><button class="secondary" onclick="closeModal()" type="button">Cancel</button><button class="primary" id="cSave" type="button">Create task</button></div>`);
    document.getElementById("cSave").onclick = () => {
      const title = document.getElementById("cTTitle").value.trim();
      if (!title) return toast("Enter task title", "err");
      state.tasks.unshift({ id: uid("tsk"), title, owner: document.getElementById("cTOwner").value, department: user.department, scope: "Team Tasks", priority: document.getElementById("cTPrio").value, status: "Pending" });
      addAudit(`Task assigned · ${title}`);
      saveState(); closeModal(); go("tasks", true); toast("Task created");
    };
  } else if (kind === "admin") {
    const allowedRoles = user.roleId === "master_admin" ? Object.keys(ROLE_POLICY) : Object.keys(ROLE_POLICY).filter(r => r !== "master_admin");
    openModal("Add portal user", `
      <div class="form-grid">
        <div class="field"><label for="cUName">Full name</label><input class="filter" id="cUName" placeholder="e.g. Kiran Kumar"></div>
        <div class="form-row-2">
          <div class="field"><label for="cURole">Role</label><select class="filter" id="cURole">${allowedRoles.map(r => `<option value="${r}">${ROLE_LABELS[r]}</option>`).join("")}</select></div>
          <div class="field"><label for="cUDept">Department</label>
            <select class="filter" id="cUDept">
              <option>Executive &amp; Platform</option>
              <option>Operations</option>
              <option>Vendor Verification</option>
              <option>Police Department</option>
              <option>Local Municipal / Civic Office</option>
              <option>District Association</option>
              <option>Field Operations</option>
            </select>
          </div>
        </div>
      </div>`,
      `<div class="modal-foot-right"><button class="secondary" onclick="closeModal()" type="button">Cancel</button><button class="primary" id="cSave" type="button">Add user</button></div>`);
    document.getElementById("cSave").onclick = () => {
      const name = document.getElementById("cUName").value.trim();
      const roleId = document.getElementById("cURole").value;
      if (!name) return toast("Enter a name", "err");
      if (roleId === "master_admin" && user.roleId !== "master_admin") return toast("Only Master Admin can create Master Admin", "err");
      state.users.unshift({
        id: uid("usr"), name, roleId, role: ROLE_LABELS[roleId],
        group: ROLE_POLICY[roleId].group, region: "NTR District",
        department: document.getElementById("cUDept").value,
        team: ROLE_LABELS[roleId],
        modules: ROLE_POLICY[roleId].modules,
        active: true
      });
      addAudit(`User added · ${name} (${ROLE_LABELS[roleId]})`);
      saveState(); closeModal(); go("admin", true); toast("User added");
    };
  }
}

/* CSV Export (Data-Scoped & Auth-Checked) */
function exportCSV(kind, tag = "") {
  const user = getCurrentUser();
  if (!requireAuth(kind, "export")) return;
  const raw = kind === "field" ? state.fieldUpdates : (state[kind] || []);
  const list = scopeRecords(user, kind, raw);
  if (!list.length) return toast("No authorized rows to export", "warn");
  const keys = Object.keys(list[0]).filter(k => k !== "photoData");
  const rows = [keys, ...list.map(r => keys.map(k => Array.isArray(r[k]) ? r[k].map(x => typeof x === "object" ? `${x.action}:${x.by}` : x).join("; ") : r[k]))];
  const file = `aimarkvent-${kind}-${user.roleId}${tag ? "-" + tag.replace(/[^a-z0-9-_]/gi, "_") : ""}.csv`;
  downloadCSV(file, rows);
  addAudit(`CSV exported · ${file} (${list.length} rows)`);
  saveState(); toast(`Downloaded ${file}`);
}
function downloadCSV(filename, rows) {
  const csv = rows.map(r => r.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = filename;
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 200);
}

/* Reset & Chrome */
function confirmResetDemo() {
  openModal("Reset demo data?", `
    <p style="margin:0;font-size:13px;color:var(--text-muted);line-height:1.5">This restores all demo accounts, events, vendors, approvals, transactions, tasks, and audit logs to defaults.</p>`,
    `<div class="modal-foot-right"><button class="secondary" onclick="closeModal()" type="button">Cancel</button><button class="danger-btn" id="confirmResetBtn" type="button">Reset workspace</button></div>`);
  document.getElementById("confirmResetBtn").onclick = () => {
    localStorage.removeItem(STORAGE_KEY);
    state = defaultState();
    saveState();
    closeModal();
    applyStaticI18n();
    showLoginGateway();
    toast("Demo workspace reset");
  };
}
function toggleSidebar(force) {
  const sb = document.getElementById("sidebar");
  const scrim = document.getElementById("sidebarScrim");
  const open = typeof force === "boolean" ? force : !sb.classList.contains("open");
  sb.classList.toggle("open", open);
  scrim.classList.toggle("open", open);
}

/* Global Listeners */
document.getElementById("menuToggle").addEventListener("click", () => toggleSidebar());
document.getElementById("sidebarScrim").addEventListener("click", () => toggleSidebar(false));
document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
document.getElementById("modalBackdrop").addEventListener("click", e => { if (e.target.id === "modalBackdrop") closeModal(); });
document.getElementById("resetDemoBtn").addEventListener("click", confirmResetDemo);
document.getElementById("bannerResetBtn").addEventListener("click", confirmResetDemo);

document.getElementById("langToggle").addEventListener("click", () => {
  state.lang = state.lang === "en" ? "te" : "en";
  saveState(); applyStaticI18n();
  if (getCurrentUser()) go(currentPage, true);
  toast(state.lang === "te" ? "తెలుగు భాష ఎంచుకోబడింది" : "Switched to English");
});

const notifBtn = document.getElementById("notifBtn");
const notifPop = document.getElementById("notifPopover");
notifBtn.addEventListener("click", e => {
  e.stopPropagation();
  const next = notifPop.hidden;
  notifPop.hidden = !next;
  notifBtn.setAttribute("aria-expanded", String(next));
});
document.getElementById("markAllReadBtn").addEventListener("click", () => {
  state.notifications.forEach(n => { n.unread = false; });
  saveState(); renderNotifs(); toast("All notifications marked read");
});
document.addEventListener("click", e => {
  if (!notifPop.hidden && !notifPop.contains(e.target) && e.target !== notifBtn) {
    notifPop.hidden = true; notifBtn.setAttribute("aria-expanded", "false");
  }
});

document.getElementById("signOutBtn").addEventListener("click", () => {
  if (getCurrentUser()) addAudit("Signed out");
  state.session = null;
  saveState();
  showLoginGateway();
});

window.addEventListener("hashchange", () => {
  const user = getCurrentUser() || autoSignInRole();
  const h = window.location.hash.replace(/^#/, "");
  if (h && h !== currentPage && getPolicy(user).modules.includes(h)) go(h);
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeModal(); toggleSidebar(false);
    notifPop.hidden = true; notifBtn.setAttribute("aria-expanded", "false");
  }
});

/* Auto-enter workspace directly (no login gate on load) */
function autoSignInRole(preferredRoleId) {
  const reqRole = preferredRoleId || new URLSearchParams(window.location.search).get("role");
  const roleId = reqRole && ROLE_POLICY[reqRole] ? reqRole : "master_admin";
  const policy = ROLE_POLICY[roleId] || ROLE_POLICY.master_admin;
  let acct = state.users.find(u => u.roleId === roleId && u.active);
  if (!acct) {
    acct = {
      id: uid("usr"),
      name: ROLE_LABELS[roleId],
      roleId,
      role: ROLE_LABELS[roleId],
      group: policy.group,
      region: "NTR District",
      department: roleId === "field_team" ? "Field Operations" : "Operations",
      team: ROLE_LABELS[roleId],
      modules: policy.modules,
      active: true
    };
    state.users.push(acct);
  }
  state.session = {
    authenticated: true,
    userId: acct.id,
    displayName: acct.name,
    loginGroup: acct.group,
    roleId: acct.roleId,
    loginAt: nowStamp()
  };
  state.selectedArea = "All";
  saveState();
  return acct;
}

/* Boot */
applyStaticI18n();
const requestedRoleBoot = new URLSearchParams(window.location.search).get("role");
const initialHash = window.location.hash.replace(/^#/, "");
let bootUser = getCurrentUser();
if (!bootUser || (requestedRoleBoot && ROLE_POLICY[requestedRoleBoot] && bootUser.roleId !== requestedRoleBoot)) {
  bootUser = autoSignInRole(requestedRoleBoot);
}
document.getElementById("loginOverlay").hidden = true;
renderNotifs();
const bootPolicy = getPolicy(bootUser);
go(initialHash && bootPolicy.modules.includes(initialHash) ? initialHash : (bootPolicy.landing || "dashboard"));
