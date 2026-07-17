"use client";

import { useMemo, useState } from "react";
import styles from "./page.module.css";

type IconName =
  | "grid"
  | "alert"
  | "users"
  | "map"
  | "activity"
  | "settings"
  | "search"
  | "bell"
  | "arrow"
  | "shield"
  | "menu"
  | "close";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
    alert: <><path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 3.7 2.6 17a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.7a2 2 0 0 0-3.4 0Z"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></>,
    map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z"/><path d="M9 3v15M15 6v15"/></>,
    activity: <path d="M3 12h4l2-7 4 14 2-7h6"/>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

const incidents = [
  { id: "INC-0248", name: "Arif Rahman", place: "Airport Road, Dhaka", time: "2 min ago", speed: "68 → 8", force: "4.8 G", status: "Emergency" },
  { id: "INC-0247", name: "Nusrat Jahan", place: "Mirpur 10, Dhaka", time: "18 min ago", speed: "42 → 4", force: "3.9 G", status: "Reviewing" },
  { id: "INC-0246", name: "Samiul Islam", place: "Chattogram Highway", time: "1 hr ago", speed: "81 → 19", force: "5.2 G", status: "Resolved" },
  { id: "INC-0245", name: "Mahin Chowdhury", place: "Uttara Sector 7", time: "3 hrs ago", speed: "36 → 11", force: "3.5 G", status: "Resolved" },
];

const nav = [
  ["grid", "Overview"],
  ["alert", "Incidents"],
  ["users", "Users"],
  ["map", "Live map"],
  ["activity", "System health"],
  ["settings", "Settings"],
] as const;

export default function Home() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All incidents");
  const [menuOpen, setMenuOpen] = useState(false);
  const visible = useMemo(() => incidents.filter((item) => {
    const matchesQuery = `${item.id} ${item.name} ${item.place}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (filter === "All incidents" || item.status === filter);
  }), [query, filter]);

  return (
    <div className={styles.shell}>
      {menuOpen && <button className={styles.scrim} aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
      <aside className={`${styles.sidebar} ${menuOpen ? styles.sidebarOpen : ""}`}>
        <div className={styles.brand}>
          <span className={styles.brandMark}><Icon name="activity" size={22}/></span>
          <div><strong>ResQ Pulse</strong><span>Safety operations</span></div>
          <button className={styles.closeMenu} aria-label="Close menu" onClick={() => setMenuOpen(false)}><Icon name="close"/></button>
        </div>
        <nav aria-label="Primary navigation">
          {nav.map(([icon, label], index) => (
            <button className={index === 0 ? styles.activeNav : styles.navItem} key={label} onClick={() => setMenuOpen(false)}>
              <Icon name={icon}/><span>{label}</span>{label === "Incidents" && <b>2</b>}
            </button>
          ))}
        </nav>
        <div className={styles.sidebarFooter}>
          <div className={styles.systemStatus}><span/><div><strong>All systems operational</strong><small>Updated just now</small></div></div>
          <button className={styles.profile}><span>MA</span><div><strong>Mahmud Admin</strong><small>Super administrator</small></div><Icon name="arrow" size={16}/></button>
        </div>
      </aside>

      <main className={styles.main}>
        <header className={styles.topbar}>
          <button className={styles.menuButton} aria-label="Open menu" onClick={() => setMenuOpen(true)}><Icon name="menu"/></button>
          <div className={styles.search}><Icon name="search" size={18}/><label className={styles.srOnly} htmlFor="global-search">Search incidents</label><input id="global-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search users, incidents, locations…"/></div>
          <div className={styles.topActions}><span className={styles.live}><i/> Live monitoring</span><button aria-label="Notifications" className={styles.iconButton}><Icon name="bell"/><b>2</b></button></div>
        </header>

        <div className={styles.content}>
          <section className={styles.heading}>
            <div><p className={styles.eyebrow}>Friday, 17 July</p><h1>Operations overview</h1><p>Monitor active users and respond to emergencies in real time.</p></div>
            <button className={styles.primaryButton}><Icon name="map" size={18}/> Open live map</button>
          </section>

          <section className={styles.metrics} aria-label="Key metrics">
            <article><span className={styles.metricIcon}><Icon name="alert"/></span><div><p>Active incidents</p><strong>2</strong><small className={styles.dangerText}>1 requires action</small></div></article>
            <article><span className={`${styles.metricIcon} ${styles.blue}`}><Icon name="users"/></span><div><p>Users monitored</p><strong>1,284</strong><small>842 currently online</small></div></article>
            <article><span className={`${styles.metricIcon} ${styles.green}`}><Icon name="shield"/></span><div><p>Resolved today</p><strong>14</strong><small className={styles.successText}>Avg. response 2m 18s</small></div></article>
            <article><span className={`${styles.metricIcon} ${styles.amber}`}><Icon name="activity"/></span><div><p>Detector health</p><strong>98.7%</strong><small>17 devices need attention</small></div></article>
          </section>

          <section className={styles.grid}>
            <article className={styles.emergencyCard}>
              <div className={styles.cardHeader}><div><span className={styles.pulse}/><div><p>Active emergency</p><h2>Possible crash detected</h2></div></div><span className={styles.timer}>02:14</span></div>
              <div className={styles.mapPanel} aria-label="Map showing emergency near Airport Road">
                <div className={styles.roadA}/><div className={styles.roadB}/><div className={styles.roadC}/>
                <span className={styles.mapLabelA}>Airport Road</span><span className={styles.mapLabelB}>Banani</span>
                <div className={styles.mapPin}><span/></div>
                <div className={styles.mapUser}><strong>Arif Rahman</strong><small>Last update 12 sec ago</small></div>
              </div>
              <div className={styles.emergencyDetails}>
                <div><span>Impact force</span><strong>4.8 G</strong></div><div><span>Speed drop</span><strong>68 → 8 km/h</strong></div><div><span>Location accuracy</span><strong>± 6 metres</strong></div>
              </div>
              <div className={styles.emergencyActions}><button className={styles.primaryButton}>View incident <Icon name="arrow" size={17}/></button><button className={styles.secondaryButton}>Mark as reviewed</button></div>
            </article>

            <aside className={styles.activityCard}>
              <div className={styles.sectionTitle}><div><p>Live activity</p><h2>Response timeline</h2></div><button>View log</button></div>
              <ol className={styles.timeline}>
                <li className={styles.critical}><span/><div><strong>Crash confirmed</strong><p>Sensor fusion matched emergency threshold.</p><small>10:42:18</small></div></li>
                <li><span/><div><strong>Emergency SMS sent</strong><p>Location shared with 2 contacts.</p><small>10:42:48</small></div></li>
                <li><span/><div><strong>Primary contact called</strong><p>Call connected for 36 seconds.</p><small>10:42:51</small></div></li>
                <li><span/><div><strong>Admin notified</strong><p>Incident assigned to operations desk.</p><small>10:43:02</small></div></li>
              </ol>
            </aside>
          </section>

          <section className={styles.tableCard}>
            <div className={styles.tableTop}><div><p>Incident log</p><h2>Recent incidents</h2></div><div className={styles.tableControls}><label><span className={styles.srOnly}>Filter incidents</span><select value={filter} onChange={(e) => setFilter(e.target.value)}><option>All incidents</option><option>Emergency</option><option>Reviewing</option><option>Resolved</option></select></label><button>View all <Icon name="arrow" size={16}/></button></div></div>
            <div className={styles.tableWrap}><table><thead><tr><th>Incident</th><th>User</th><th>Location</th><th>Speed drop</th><th>Impact</th><th>Status</th><th><span className={styles.srOnly}>Action</span></th></tr></thead>
              <tbody>{visible.map((item) => <tr key={item.id}><td><strong>{item.id}</strong><small>{item.time}</small></td><td>{item.name}</td><td>{item.place}</td><td className={styles.mono}>{item.speed} km/h</td><td className={styles.mono}>{item.force}</td><td><span className={`${styles.status} ${styles[item.status.toLowerCase()]}`}>{item.status}</span></td><td><button className={styles.rowButton} aria-label={`Open ${item.id}`}><Icon name="arrow" size={17}/></button></td></tr>)}</tbody>
            </table>{visible.length === 0 && <div className={styles.empty}>No incidents match your search.</div>}</div>
          </section>
        </div>
      </main>
    </div>
  );
}
