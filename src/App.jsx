import { useState, useEffect, useRef } from "react";

// ─── Palette ────────────────────────────────────────────────────
const C = {
  navy:   "#0B2545",
  navyD:  "#061A2E",
  teal:   "#1282A2",
  mint:   "#02C39A",
  ice:    "#EEF6FB",
  slate:  "#334155",
  muted:  "#64748B",
  border: "#CBD5E1",
  white:  "#FFFFFF",
  warn:   "#F59E0B",
  red:    "#EF4444",
  purple: "#818CF8",
};

// ─── Fake Data ───────────────────────────────────────────────────
const TRUCKS = [
  { id: 1, plate: "WA 1234 B", driver: "Ahmad Zaki",    assistant: "Raju Pillai",   area: "Chow Kit / Sentul",      deliveries: 8,  done: 5 },
  { id: 2, plate: "WB 5678 C", driver: "Mohd Farid",    assistant: "Selvam Kumar",  area: "Kepong / Sri Damansara", deliveries: 6,  done: 6 },
  { id: 3, plate: "WC 9012 D", driver: "Lee Chong Wei", assistant: "Muthu Raj",     area: "Setapak / Wangsa Maju",  deliveries: 10, done: 3 },
  { id: 4, plate: "WD 3456 E", driver: "Tan Ah Kow",    assistant: "Suresh Nair",   area: "Ampang / Pandan",        deliveries: 7,  done: 7 },
];

const STATUSES = {
  pending:    { label: "Pending",     color: C.muted,  bg: "#F1F5F9" },
  picking:    { label: "Picking",     color: C.warn,   bg: "#FFFBEB" },
  out:        { label: "Out for Del", color: C.teal,   bg: "#EFF9FD" },
  delivered:  { label: "Delivered",   color: C.mint,   bg: "#ECFDF5" },
  returned:   { label: "Returned",    color: C.red,    bg: "#FEF2F2" },
};

const OUTLETS = [
  "Restoran Nasi Kandar Pelita",
  "Kedai Runcit Ah Chong",
  "Warung Mak Timah",
  "Sri Ananda Bhavan",
  "Mydin Hypermarket",
  "Lotus's Chow Kit",
  "99 Speedmart Sentul",
  "Restoran Sup Hameed",
  "Happy Mart Sri Damansara",
  "Kedai Runcit Soon Heng",
  "Fatty Crab Restaurant",
  "Kedai Makanan Pak Ali",
];

const INVOICES_BASE = [
  { inv: "INV-2024-00891", outlet: OUTLETS[0],  truck: 1, amount: 1240.50, items: 14, status: "delivered",  temp: "4.2°C", time: "08:47",  photo: true },
  { inv: "INV-2024-00892", outlet: OUTLETS[1],  truck: 1, amount:  380.00, items: 5,  status: "delivered",  temp: "4.5°C", time: "09:22",  photo: true },
  { inv: "INV-2024-00893", outlet: OUTLETS[2],  truck: 1, amount:  670.00, items: 8,  status: "delivered",  temp: "4.1°C", time: "10:05",  photo: true },
  { inv: "INV-2024-00894", outlet: OUTLETS[3],  truck: 1, amount: 2100.00, items: 22, status: "delivered",  temp: "4.3°C", time: "10:51",  photo: true },
  { inv: "INV-2024-00895", outlet: OUTLETS[4],  truck: 1, amount:  920.00, items: 11, status: "delivered",  temp: "4.6°C", time: "11:30",  photo: true },
  { inv: "INV-2024-00896", outlet: OUTLETS[5],  truck: 1, amount: 1580.00, items: 18, status: "out",        temp: null,    time: null,     photo: false },
  { inv: "INV-2024-00897", outlet: OUTLETS[6],  truck: 1, amount:  440.00, items: 6,  status: "pending",    temp: null,    time: null,     photo: false },
  { inv: "INV-2024-00898", outlet: OUTLETS[7],  truck: 1, amount:  890.00, items: 10, status: "pending",    temp: null,    time: null,     photo: false },
  { inv: "INV-2024-00899", outlet: OUTLETS[8],  truck: 2, amount:  530.00, items: 7,  status: "delivered",  temp: "3.9°C", time: "08:15",  photo: true },
  { inv: "INV-2024-00900", outlet: OUTLETS[9],  truck: 2, amount: 1760.00, items: 19, status: "delivered",  temp: "4.0°C", time: "09:10",  photo: true },
  { inv: "INV-2024-00901", outlet: OUTLETS[10], truck: 2, amount:  310.00, items: 4,  status: "delivered",  temp: "4.2°C", time: "10:00",  photo: true },
  { inv: "INV-2024-00902", outlet: OUTLETS[11], truck: 2, amount:  640.00, items: 9,  status: "delivered",  temp: "4.1°C", time: "10:55",  photo: true },
  { inv: "INV-2024-00903", outlet: OUTLETS[0],  truck: 2, amount: 1120.00, items: 13, status: "delivered",  temp: "4.4°C", time: "11:40",  photo: true },
  { inv: "INV-2024-00904", outlet: OUTLETS[1],  truck: 2, amount:  780.00, items: 8,  status: "delivered",  temp: "4.3°C", time: "12:20",  photo: true },
  { inv: "INV-2024-00905", outlet: OUTLETS[2],  truck: 3, amount: 2400.00, items: 26, status: "delivered",  temp: "4.0°C", time: "08:30",  photo: true },
  { inv: "INV-2024-00906", outlet: OUTLETS[3],  truck: 3, amount:  560.00, items: 7,  status: "delivered",  temp: "3.8°C", time: "09:25",  photo: true },
  { inv: "INV-2024-00907", outlet: OUTLETS[4],  truck: 3, amount: 1350.00, items: 15, status: "delivered",  temp: "4.1°C", time: "10:15",  photo: true },
  { inv: "INV-2024-00908", outlet: OUTLETS[5],  truck: 3, amount:  870.00, items: 10, status: "out",        temp: null,    time: null,     photo: false },
  { inv: "INV-2024-00909", outlet: OUTLETS[6],  truck: 3, amount: 1640.00, items: 18, status: "out",        temp: null,    time: null,     photo: false },
  { inv: "INV-2024-00910", outlet: OUTLETS[7],  truck: 3, amount:  490.00, items: 6,  status: "pending",    temp: null,    time: null,     photo: false },
  { inv: "INV-2024-00911", outlet: OUTLETS[8],  truck: 3, amount:  720.00, items: 9,  status: "pending",    temp: null,    time: null,     photo: false },
  { inv: "INV-2024-00912", outlet: OUTLETS[9],  truck: 3, amount: 1100.00, items: 12, status: "pending",    temp: null,    time: null,     photo: false },
  { inv: "INV-2024-00913", outlet: OUTLETS[10], truck: 3, amount:  380.00, items: 5,  status: "pending",    temp: null,    time: null,     photo: false },
  { inv: "INV-2024-00914", outlet: OUTLETS[11], truck: 3, amount:  590.00, items: 7,  status: "pending",    temp: null,    time: null,     photo: false },
  { inv: "INV-2024-00915", outlet: OUTLETS[2],  truck: 3, amount:  310.00, items: 4,  status: "pending",    temp: null,    time: null,     photo: false },
  { inv: "INV-2024-00916", outlet: OUTLETS[0],  truck: 3, amount:  460.00, items: 6,  status: "pending",    temp: null,    time: null,     photo: false },
  { inv: "INV-2024-00917", outlet: OUTLETS[4],  truck: 4, amount: 3200.00, items: 34, status: "delivered",  temp: "4.5°C", time: "08:00",  photo: true },
  { inv: "INV-2024-00918", outlet: OUTLETS[5],  truck: 4, amount:  680.00, items: 8,  status: "delivered",  temp: "4.2°C", time: "09:00",  photo: true },
  { inv: "INV-2024-00919", outlet: OUTLETS[6],  truck: 4, amount: 1450.00, items: 16, status: "delivered",  temp: "4.0°C", time: "10:00",  photo: true },
  { inv: "INV-2024-00920", outlet: OUTLETS[7],  truck: 4, amount:  990.00, items: 11, status: "delivered",  temp: "4.1°C", time: "11:00",  photo: true },
  { inv: "INV-2024-00921", outlet: OUTLETS[8],  truck: 4, amount: 1780.00, items: 20, status: "delivered",  temp: "4.3°C", time: "12:00",  photo: true },
  { inv: "INV-2024-00922", outlet: OUTLETS[9],  truck: 4, amount:  510.00, items: 6,  status: "delivered",  temp: "4.4°C", time: "13:00",  photo: true },
  { inv: "INV-2024-00923", outlet: OUTLETS[10], truck: 4, amount:  840.00, items: 10, status: "delivered",  temp: "4.2°C", time: "13:45",  photo: true },
];

const today = new Date();
const dateStr = today.toLocaleDateString("en-MY", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

// ─── Helpers ─────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const s = STATUSES[status];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      padding: "2px 10px", borderRadius: 99, fontSize: 11, fontWeight: 600,
      color: s.color, background: s.bg, whiteSpace: "nowrap"
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.color, display: "inline-block" }} />
      {s.label}
    </span>
  );
}

function TruckProgress({ truck }) {
  const pct = Math.round((truck.done / truck.deliveries) * 100);
  const color = pct === 100 ? C.mint : pct >= 50 ? C.teal : C.warn;
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 11, color: C.muted }}>
        <span>{truck.done} / {truck.deliveries} delivered</span>
        <span style={{ fontWeight: 700, color }}>{pct}%</span>
      </div>
      <div style={{ background: "#E2E8F0", borderRadius: 99, height: 6, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 99, transition: "width 1s ease" }} />
      </div>
    </div>
  );
}

// ─── Sidebar ─────────────────────────────────────────────────────
const NAV_ITEMS = [
  { key: "dashboard",   icon: "⊞",  label: "Dashboard"    },
  { key: "deliveries",  icon: "🚛", label: "Deliveries"   },
  { key: "invoices",    icon: "🧾", label: "Invoices"     },
  { key: "picking",     icon: "📦", label: "Warehouse"    },
  { key: "drivers",     icon: "👤", label: "Drivers"      },
  { key: "trucks",      icon: "🔧", label: "Trucks"       },
];

function Sidebar({ active, onNav, collapsed }) {
  return (
    <div style={{
      width: collapsed ? 56 : 200, minWidth: collapsed ? 56 : 200,
      background: C.navyD, display: "flex", flexDirection: "column",
      transition: "width .25s, min-width .25s", overflow: "hidden"
    }}>
      {/* Logo */}
      <div style={{ padding: collapsed ? "18px 0" : "18px 16px", borderBottom: `1px solid #1C3A5E`, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 20 }}>🚚</span>
        {!collapsed && <span style={{ color: C.white, fontWeight: 800, fontSize: 15, letterSpacing: 0.5 }}>FleetOps</span>}
      </div>
      {/* Nav */}
      <nav style={{ flex: 1, paddingTop: 8 }}>
        {NAV_ITEMS.map(n => (
          <button key={n.key} onClick={() => onNav(n.key)} style={{
            display: "flex", alignItems: "center", gap: 10,
            width: "100%", padding: collapsed ? "10px 0" : "10px 16px",
            justifyContent: collapsed ? "center" : "flex-start",
            background: active === n.key ? "#112240" : "transparent",
            border: "none", cursor: "pointer",
            borderLeft: active === n.key ? `3px solid ${C.mint}` : "3px solid transparent",
            color: active === n.key ? C.mint : "#7BAFC5",
            fontSize: 13, fontWeight: active === n.key ? 700 : 400,
            transition: "all .15s"
          }}>
            <span style={{ fontSize: 16 }}>{n.icon}</span>
            {!collapsed && n.label}
          </button>
        ))}
      </nav>
      {/* Portal tag */}
      {!collapsed && (
        <div style={{ padding: "12px 16px", borderTop: `1px solid #1C3A5E` }}>
          <div style={{ fontSize: 10, color: "#3A6080", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Admin Portal</div>
          <div style={{ fontSize: 11, color: "#7BAFC5", marginTop: 2 }}>demo@fleetops.my</div>
        </div>
      )}
    </div>
  );
}

// ─── Top Bar ─────────────────────────────────────────────────────
function TopBar({ title, onToggle, liveCount }) {
  const [time, setTime] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t); }, []);
  return (
    <div style={{
      height: 52, background: C.white, borderBottom: `1px solid ${C.border}`,
      display: "flex", alignItems: "center", padding: "0 20px", gap: 12, flexShrink: 0
    }}>
      <button onClick={onToggle} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18, color: C.muted }}>☰</button>
      <span style={{ fontWeight: 700, color: C.navy, fontSize: 15, flex: 1 }}>{title}</span>
      {liveCount > 0 && (
        <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: C.teal, fontWeight: 600 }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: C.mint, boxShadow: `0 0 0 3px ${C.mint}33`, animation: "pulse 2s infinite" }} />
          {liveCount} trucks active
        </span>
      )}
      <span style={{ fontSize: 12, color: C.muted, fontFamily: "monospace" }}>
        {time.toLocaleTimeString("en-MY")}
      </span>
      <div style={{ width: 30, height: 30, borderRadius: "50%", background: C.teal, display: "flex", alignItems: "center", justifyContent: "center", color: C.white, fontSize: 13, fontWeight: 700 }}>A</div>
    </div>
  );
}

// ─── Dashboard Screen ─────────────────────────────────────────────
function DashboardScreen({ invoices, onNav }) {
  const total   = invoices.length;
  const done    = invoices.filter(i => i.status === "delivered").length;
  const out     = invoices.filter(i => i.status === "out").length;
  const pending = invoices.filter(i => i.status === "pending").length;
  const returned= invoices.filter(i => i.status === "returned").length;
  const revenue = invoices.filter(i => i.status === "delivered").reduce((s, i) => s + i.amount, 0);
  const activeTrucks = TRUCKS.filter(t => t.done < t.deliveries).length;

  const kpis = [
    { label: "Total Deliveries", val: total,               sub: "today",             color: C.teal   },
    { label: "Delivered",        val: done,                sub: `${Math.round(done/total*100)}% completion`, color: C.mint   },
    { label: "Out for Delivery", val: out,                 sub: "en route now",      color: C.warn   },
    { label: "Revenue (Est.)",   val: `RM ${revenue.toLocaleString("en-MY", {minimumFractionDigits:2})}`, sub: "from completed PODs", color: C.purple },
  ];

  return (
    <div style={{ padding: 24, overflowY: "auto", flex: 1 }}>
      <div style={{ marginBottom: 6, color: C.muted, fontSize: 13 }}>{dateStr}</div>
      <h2 style={{ margin: "0 0 20px", color: C.navy, fontSize: 20, fontWeight: 800 }}>Today's Operation</h2>

      {/* KPI cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 24 }}>
        {kpis.map(k => (
          <div key={k.label} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, padding: "16px 18px", boxShadow: "0 1px 4px #0001" }}>
            <div style={{ fontSize: 11, color: C.muted, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{k.label}</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: k.color, margin: "6px 0 2px" }}>{k.val}</div>
            <div style={{ fontSize: 11, color: C.muted }}>{k.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Truck status */}
        <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, padding: 18, boxShadow: "0 1px 4px #0001" }}>
          <div style={{ fontWeight: 700, color: C.navy, marginBottom: 14, fontSize: 14 }}>🚛 Fleet Status</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {TRUCKS.map(t => (
              <div key={t.id}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <div>
                    <span style={{ fontWeight: 700, fontSize: 13, color: C.slate }}>{t.plate}</span>
                    <span style={{ fontSize: 11, color: C.muted, marginLeft: 8 }}>{t.driver}</span>
                  </div>
                  <span style={{ fontSize: 11, color: C.muted }}>{t.area}</span>
                </div>
                <TruckProgress truck={t} />
              </div>
            ))}
          </div>
        </div>

        {/* Recent activity */}
        <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, padding: 18, boxShadow: "0 1px 4px #0001" }}>
          <div style={{ fontWeight: 700, color: C.navy, marginBottom: 14, fontSize: 14 }}>⚡ Recent Activity</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {invoices.filter(i => i.status === "delivered" && i.time).slice(-6).reverse().map((inv, idx) => (
              <div key={inv.inv} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: idx < 5 ? `1px solid ${C.border}` : "none" }}>
                <span style={{ width: 28, height: 28, borderRadius: "50%", background: "#ECFDF5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, flexShrink: 0 }}>✓</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: C.slate, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{inv.outlet}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>{inv.inv} · {inv.temp}</div>
                </div>
                <span style={{ fontSize: 11, color: C.muted, flexShrink: 0 }}>{inv.time}</span>
              </div>
            ))}
          </div>
          <button onClick={() => onNav("deliveries")} style={{ marginTop: 12, width: "100%", padding: "8px 0", background: C.ice, border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 12, color: C.teal, fontWeight: 600, cursor: "pointer" }}>
            View all deliveries →
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Deliveries Screen ───────────────────────────────────────────
function DeliveriesScreen({ invoices, onSelect }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [truckFilter, setTruckFilter] = useState("all");

  const filtered = invoices.filter(i => {
    if (filter !== "all" && i.status !== filter) return false;
    if (truckFilter !== "all" && i.truck !== parseInt(truckFilter)) return false;
    if (search && !i.outlet.toLowerCase().includes(search.toLowerCase()) && !i.inv.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div style={{ padding: 24, overflowY: "auto", flex: 1 }}>
      <h2 style={{ margin: "0 0 4px", color: C.navy, fontSize: 20, fontWeight: 800 }}>Deliveries</h2>
      <div style={{ color: C.muted, fontSize: 13, marginBottom: 18 }}>{dateStr} · {invoices.length} total</div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
        <input
          placeholder="Search outlet or invoice…"
          value={search} onChange={e => setSearch(e.target.value)}
          style={{ padding: "7px 12px", border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 13, outline: "none", minWidth: 220, color: C.slate }}
        />
        <select value={truckFilter} onChange={e => setTruckFilter(e.target.value)}
          style={{ padding: "7px 10px", border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 13, color: C.slate, background: C.white }}>
          <option value="all">All Trucks</option>
          {TRUCKS.map(t => <option key={t.id} value={t.id}>{t.plate}</option>)}
        </select>
        <div style={{ display: "flex", gap: 6 }}>
          {["all", "delivered", "out", "pending", "returned"].map(s => (
            <button key={s} onClick={() => setFilter(s)} style={{
              padding: "6px 12px", borderRadius: 99, fontSize: 12, fontWeight: 600, cursor: "pointer",
              border: `1px solid ${filter === s ? C.teal : C.border}`,
              background: filter === s ? C.teal : C.white,
              color: filter === s ? C.white : C.muted,
              transition: "all .15s"
            }}>
              {s === "all" ? "All" : STATUSES[s].label}
              <span style={{ marginLeft: 5, background: filter === s ? "#ffffff33" : C.ice, borderRadius: 99, padding: "1px 6px", fontSize: 11 }}>
                {s === "all" ? invoices.length : invoices.filter(i => i.status === s).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden", boxShadow: "0 1px 4px #0001" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: C.ice }}>
              {["Invoice", "Outlet", "Truck", "Amount", "Items", "Status", "Temp", "Time", "POD"].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: C.muted, fontSize: 11, textTransform: "uppercase", letterSpacing: 0.4, whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((inv, idx) => (
              <tr key={inv.inv} onClick={() => onSelect(inv)}
                style={{ borderTop: `1px solid ${C.border}`, background: idx % 2 === 0 ? C.white : "#FAFBFC", cursor: "pointer", transition: "background .1s" }}
                onMouseEnter={e => e.currentTarget.style.background = C.ice}
                onMouseLeave={e => e.currentTarget.style.background = idx % 2 === 0 ? C.white : "#FAFBFC"}
              >
                <td style={{ padding: "10px 14px", color: C.teal, fontWeight: 600, whiteSpace: "nowrap" }}>{inv.inv}</td>
                <td style={{ padding: "10px 14px", color: C.slate, maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{inv.outlet}</td>
                <td style={{ padding: "10px 14px", color: C.muted, whiteSpace: "nowrap" }}>{TRUCKS.find(t => t.id === inv.truck)?.plate}</td>
                <td style={{ padding: "10px 14px", color: C.slate, fontWeight: 600 }}>RM {inv.amount.toFixed(2)}</td>
                <td style={{ padding: "10px 14px", color: C.muted }}>{inv.items}</td>
                <td style={{ padding: "10px 14px" }}><StatusBadge status={inv.status} /></td>
                <td style={{ padding: "10px 14px", color: inv.temp ? C.teal : C.border, fontSize: 12 }}>{inv.temp || "—"}</td>
                <td style={{ padding: "10px 14px", color: C.muted, fontSize: 12 }}>{inv.time || "—"}</td>
                <td style={{ padding: "10px 14px", fontSize: 16 }}>{inv.photo ? "📸" : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ padding: 40, textAlign: "center", color: C.muted, fontSize: 14 }}>No deliveries match this filter.</div>
        )}
      </div>
    </div>
  );
}

// ─── Delivery Detail Modal ────────────────────────────────────────
function DeliveryModal({ inv, onClose, onStatusChange }) {
  const truck = TRUCKS.find(t => t.id === inv.truck);
  const [status, setStatus] = useState(inv.status);
  const [remark, setRemark] = useState("");
  const [saved, setSaved] = useState(false);

  function handleSave() {
    onStatusChange(inv.inv, status, remark);
    setSaved(true);
    setTimeout(() => { setSaved(false); onClose(); }, 800);
  }

  return (
    <div style={{ position: "fixed", inset: 0, background: "#00000066", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center" }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: C.white, borderRadius: 16, width: 540, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 20px 60px #0004" }}>
        {/* Header */}
        <div style={{ background: C.navy, padding: "18px 22px", borderRadius: "16px 16px 0 0", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ color: C.mint, fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>Delivery Detail</div>
            <div style={{ color: C.white, fontSize: 17, fontWeight: 800, marginTop: 2 }}>{inv.inv}</div>
            <div style={{ color: "#7BAFC5", fontSize: 13, marginTop: 2 }}>{inv.outlet}</div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#7BAFC5", fontSize: 20, cursor: "pointer", lineHeight: 1 }}>✕</button>
        </div>

        <div style={{ padding: 22 }}>
          {/* Info grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 18 }}>
            {[
              ["Truck", truck?.plate],
              ["Driver", truck?.driver],
              ["Assistant", truck?.assistant],
              ["Amount", `RM ${inv.amount.toFixed(2)}`],
              ["Items", inv.items],
              ["Temperature", inv.temp || "Not yet captured"],
              ["Arrival Time", inv.time ? `${inv.time} MYT` : "Not yet"],
              ["POD Photo", inv.photo ? "✓ Captured" : "Pending"],
            ].map(([k, v]) => (
              <div key={k} style={{ background: C.ice, borderRadius: 8, padding: "10px 12px" }}>
                <div style={{ fontSize: 10, color: C.muted, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 }}>{k}</div>
                <div style={{ fontSize: 13, color: C.slate, fontWeight: 600, marginTop: 3 }}>{v}</div>
              </div>
            ))}
          </div>

          {/* POD photo placeholder */}
          {inv.photo && (
            <div style={{ marginBottom: 18 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.navy, marginBottom: 8 }}>📸 Proof of Delivery</div>
              <div style={{ background: C.ice, border: `1px dashed ${C.border}`, borderRadius: 10, height: 120, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: C.muted, fontSize: 13 }}>
                <span style={{ fontSize: 28 }}>🖼️</span>
                <span style={{ marginTop: 6 }}>Photo captured at {inv.time} MYT</span>
                <span style={{ fontSize: 11, marginTop: 2, color: "#94A3B8" }}>GPS: 3.1390° N, 101.6869° E</span>
              </div>
            </div>
          )}

          {/* Status edit */}
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 12, fontWeight: 700, color: C.navy, display: "block", marginBottom: 6 }}>Update Status</label>
            <select value={status} onChange={e => setStatus(e.target.value)}
              style={{ width: "100%", padding: "9px 12px", border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 13, color: C.slate, background: C.white }}>
              {Object.entries(STATUSES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
          </div>

          <div style={{ marginBottom: 18 }}>
            <label style={{ fontSize: 12, fontWeight: 700, color: C.navy, display: "block", marginBottom: 6 }}>Remark (optional)</label>
            <textarea value={remark} onChange={e => setRemark(e.target.value)} rows={2} placeholder="e.g. Customer requested reschedule, outlet closed…"
              style={{ width: "100%", padding: "9px 12px", border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 13, color: C.slate, resize: "vertical", boxSizing: "border-box", fontFamily: "inherit" }} />
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={handleSave} style={{
              flex: 1, padding: "10px 0", background: saved ? C.mint : C.teal, border: "none", borderRadius: 8,
              color: C.white, fontWeight: 700, fontSize: 14, cursor: "pointer", transition: "background .2s"
            }}>
              {saved ? "✓ Saved!" : "Save Changes"}
            </button>
            <button onClick={onClose} style={{ padding: "10px 18px", background: C.white, border: `1px solid ${C.border}`, borderRadius: 8, color: C.muted, fontSize: 14, cursor: "pointer" }}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Picking Screen ───────────────────────────────────────────────
function PickingScreen() {
  const picks = [
    { id: "PICK-240617-001", truck: "WA 1234 B", items: 14, status: "reviewed", picker: "Halim bin Saad",   reviewer: "Suhaimi Ahmad",  time: "06:15" },
    { id: "PICK-240617-002", truck: "WB 5678 C", items: 19, status: "reviewed", picker: "Razif Nordin",     reviewer: "Azlan Hamid",    time: "06:40" },
    { id: "PICK-240617-003", truck: "WC 9012 D", items: 26, status: "picked",   picker: "Hisham Kassim",    reviewer: null,             time: "07:10" },
    { id: "PICK-240617-004", truck: "WD 3456 E", items: 34, status: "reviewed", picker: "Faizal Rahman",    reviewer: "Nordin Ismail",  time: "06:05" },
  ];
  return (
    <div style={{ padding: 24, overflowY: "auto", flex: 1 }}>
      <h2 style={{ margin: "0 0 4px", color: C.navy, fontSize: 20, fontWeight: 800 }}>Warehouse Picking</h2>
      <div style={{ color: C.muted, fontSize: 13, marginBottom: 18 }}>Picking date: {dateStr}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {picks.map(p => (
          <div key={p.id} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, padding: "14px 18px", display: "flex", alignItems: "center", gap: 16, boxShadow: "0 1px 3px #0001" }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, color: C.slate, fontSize: 14 }}>{p.id}</div>
              <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>Truck: {p.truck} · {p.items} items · Started {p.time}</div>
            </div>
            <div style={{ fontSize: 12, color: C.muted }}>
              <div>Picker: <strong style={{ color: C.slate }}>{p.picker}</strong></div>
              <div>Reviewer: <strong style={{ color: p.reviewer ? C.slate : C.warn }}>{p.reviewer || "Pending review"}</strong></div>
            </div>
            <span style={{
              padding: "4px 12px", borderRadius: 99, fontSize: 11, fontWeight: 700,
              background: p.status === "reviewed" ? "#ECFDF5" : "#FFFBEB",
              color: p.status === "reviewed" ? C.mint : C.warn
            }}>
              {p.status === "reviewed" ? "✓ Reviewed" : "⏳ Picked — awaiting review"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Generic placeholder screen ──────────────────────────────────
function PlaceholderScreen({ title, icon, desc }) {
  return (
    <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12, color: C.muted }}>
      <span style={{ fontSize: 48 }}>{icon}</span>
      <div style={{ fontWeight: 700, fontSize: 18, color: C.navy }}>{title}</div>
      <div style={{ fontSize: 14, maxWidth: 300, textAlign: "center" }}>{desc}</div>
      <div style={{ marginTop: 8, padding: "8px 18px", background: C.ice, borderRadius: 99, fontSize: 12, color: C.teal, fontWeight: 600 }}>Demo: full feature available in production</div>
    </div>
  );
}

// ─── Demo Banner ─────────────────────────────────────────────────
function DemoBanner() {
  return (
    <div style={{ background: `linear-gradient(90deg, ${C.navy}, ${C.teal})`, color: C.white, fontSize: 12, padding: "7px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
      <span>🎯 <strong>DEMO MODE</strong> — Sample data only. No real deliveries or drivers.</span>
      <span style={{ color: C.mint, fontWeight: 700 }}>FleetOps by OAT</span>
    </div>
  );
}

// ─── Root App ─────────────────────────────────────────────────────
export default function FleetOpsDemo() {
  const [nav, setNav]         = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [invoices, setInvoices]   = useState(INVOICES_BASE);
  const [selected, setSelected]   = useState(null);

  // Simulate one "out" delivery completing every 18s for the live feel
  useEffect(() => {
    const t = setInterval(() => {
      setInvoices(prev => {
        const outIdx = prev.findIndex(i => i.status === "out");
        if (outIdx === -1) return prev;
        const now = new Date();
        const timeStr = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
        const next = [...prev];
        next[outIdx] = { ...next[outIdx], status: "delivered", temp: `${(3.8 + Math.random() * 0.9).toFixed(1)}°C`, time: timeStr, photo: true };
        return next;
      });
    }, 18000);
    return () => clearInterval(t);
  }, []);

  function handleStatusChange(invNo, newStatus, remark) {
    setInvoices(prev => prev.map(i => i.inv === invNo ? { ...i, status: newStatus } : i));
    setSelected(null);
  }

  const screenTitles = { dashboard: "Dashboard", deliveries: "Deliveries", invoices: "Invoices", picking: "Warehouse Picking", drivers: "Drivers", trucks: "Trucks" };
  const liveCount = TRUCKS.filter(t => invoices.filter(i => i.truck === t.id && i.status === "out").length > 0).length;

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', Arial, sans-serif", display: "flex", flexDirection: "column", height: "100vh", background: "#F8FAFC", overflow: "hidden" }}>
      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 99px; }
      `}</style>
      <DemoBanner />
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <Sidebar active={nav} onNav={setNav} collapsed={collapsed} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <TopBar title={screenTitles[nav]} onToggle={() => setCollapsed(c => !c)} liveCount={liveCount} />
          {nav === "dashboard"  && <DashboardScreen invoices={invoices} onNav={setNav} />}
          {nav === "deliveries" && <DeliveriesScreen invoices={invoices} onSelect={setSelected} />}
          {nav === "picking"    && <PickingScreen />}
          {nav === "invoices"   && <PlaceholderScreen title="Invoices" icon="🧾" desc="View and search all invoices, link to deliveries, and track amounts." />}
          {nav === "drivers"    && <PlaceholderScreen title="Drivers" icon="👤" desc="Manage driver profiles, assign trucks, and view performance history." />}
          {nav === "trucks"     && <PlaceholderScreen title="Trucks" icon="🔧" desc="Configure truck thresholds, SafeTruck credentials, and Saturday multipliers." />}
        </div>
      </div>
      {selected && <DeliveryModal inv={selected} onClose={() => setSelected(null)} onStatusChange={handleStatusChange} />}
    </div>
  );
}