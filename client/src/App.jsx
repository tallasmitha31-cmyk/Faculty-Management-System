import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Activity, ArrowDownToLine, BookOpen, Building2, CalendarDays, Check, ChevronDown, CircleUserRound, GraduationCap, LayoutDashboard, Pencil, Plus, Search, Trash2, Users, X } from "lucide-react";
import FacultyForm from "./components/FacultyForm.jsx";
import { api } from "./api.js";

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
};
const initials = name => (name || "?").split(" ").map(s => s[0]).slice(0,2).join("").toUpperCase();
const colors = ["lavender","peach","mint","blue","rose"];

export default function App() {
  const [faculty, setFaculty] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [section, setSection] = useState("overview");
  const [date, setDate] = useState(today());
  const [attendance, setAttendance] = useState([]);
  const [attendanceStatus, setAttendanceStatus] = useState({});
  const [toast, setToast] = useState("");

  const loadFaculty = useCallback(async () => {
    setLoading(true); setError("");
    try { setFaculty(await api.getFaculty(search)); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, [search]);

  const loadAttendance = useCallback(async () => {
    try {
      const rows = await api.getAttendance(date);
      setAttendance(rows);
      setAttendanceStatus(Object.fromEntries(rows.map(row => [row.faculty?._id, row.status])));
    } catch (e) { setError(e.message); }
  }, [date]);

  useEffect(() => { const timer = setTimeout(loadFaculty, 250); return () => clearTimeout(timer); }, [loadFaculty]);
  useEffect(() => { loadAttendance(); }, [loadAttendance]);

  const departments = useMemo(() => new Set(faculty.map(f => f.department)).size, [faculty]);
  const notify = message => { setToast(message); setTimeout(() => setToast(""), 2800); };

  async function saveFaculty(data) {
    if (selected) await api.updateFaculty(selected._id, data);
    else await api.addFaculty(data);
    await loadFaculty(); notify(selected ? "Faculty details updated." : "Faculty member added.");
  }
  async function removeFaculty(person) {
    if (!window.confirm(`Delete ${person.name}? This also removes their attendance records.`)) return;
    try { await api.deleteFaculty(person._id); await loadFaculty(); await loadAttendance(); notify("Faculty member deleted."); }
    catch (e) { setError(e.message); }
  }
  async function saveStatus(person, status) {
    try {
      await api.saveAttendance({ facultyId: person._id, date, status });
      setAttendanceStatus(current => ({ ...current, [person._id]: status }));
      await loadAttendance(); notify(`Attendance saved for ${person.name}.`);
    } catch (e) { setError(e.message); }
  }

  const present = Object.values(attendanceStatus).filter(s => s === "Present").length;
  const absent = Object.values(attendanceStatus).filter(s => s === "Absent").length;
  const leave = Object.values(attendanceStatus).filter(s => s === "Leave").length;

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><GraduationCap size={22}/></div><div><strong>FacultyFlow</strong><small>MANAGEMENT PORTAL</small></div></div>
      <div className="side-label">WORKSPACE</div>
      <button className={`nav-item ${section === "overview" ? "active" : ""}`} onClick={() => setSection("overview")}><LayoutDashboard size={18}/> Overview</button>
      <button className={`nav-item ${section === "attendance" ? "active" : ""}`} onClick={() => setSection("attendance")}><CalendarDays size={18}/> Attendance</button>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><BookOpen size={17}/></div><strong>Faculty records</strong><p>Keep your team information organized in one place.</p></div><div className="profile"><div className="profile-avatar">AD</div><div><strong>Administrator</strong><small>Workspace admin</small></div><ChevronDown size={16}/></div></div>
    </aside>

    <main className="main-area">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <strong>{section === "overview" ? "Overview" : "Attendance"}</strong></div><div className="top-user"><span className="status-dot"></span> System ready <CircleUserRound size={21}/></div></header>
      <div className="page-content">
        <div className="page-heading"><div><div className="eyebrow">FACULTY OPERATIONS</div><h1>{section === "overview" ? "Faculty overview" : "Attendance management"}</h1><p>{section === "overview" ? "A clear view of your faculty directory and department details." : "Record and review daily faculty attendance."}</p></div>{section === "overview" && <button className="btn btn-primary" onClick={() => {setSelected(null);setModalOpen(true);}}><Plus size={17}/> Add faculty</button>}</div>

        {error && <div className="error-banner"><span>{error}</span><button onClick={() => setError("")}><X size={16}/></button></div>}

        {section === "overview" ? <>
          <div className="stats-grid">
            <div className="stat-card"><div className="stat-top"><span>Total faculty</span><span className="stat-icon purple"><Users size={18}/></span></div><strong>{faculty.length}</strong><small>Faculty records found</small></div>
            <div className="stat-card"><div className="stat-top"><span>Departments</span><span className="stat-icon orange"><Building2 size={18}/></span></div><strong>{departments}</strong><small>Distinct departments</small></div>
            <div className="stat-card"><div className="stat-top"><span>Attendance marked</span><span className="stat-icon green"><Activity size={18}/></span></div><strong>{attendanceStatus ? Object.keys(attendanceStatus).length : 0}</strong><small>For the selected date</small></div>
          </div>
          <section className="panel">
            <div className="panel-heading"><div><h2>Faculty directory</h2><p>Manage faculty information and contact details.</p></div><div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search faculty..." aria-label="Search faculty"/></div></div>
            <div className="table-wrap"><table><thead><tr><th>FACULTY MEMBER</th><th>DEPARTMENT</th><th>DESIGNATION</th><th>CONTACT</th><th className="align-right">ACTIONS</th></tr></thead><tbody>
              {loading ? <tr><td colSpan="5" className="empty-state">Loading faculty records...</td></tr> : faculty.length === 0 ? <tr><td colSpan="5" className="empty-state"><div className="empty-icon"><Users size={22}/></div><strong>No faculty records yet</strong><span>{search ? "Try another search term." : "Add your first faculty member to get started."}</span></td></tr> :
              faculty.map((person, i) => <tr key={person._id}><td><div className="person-cell"><div className={`avatar ${colors[i % colors.length]}`}>{initials(person.name)}</div><div><strong>{person.name}</strong><small>{person.email}</small></div></div></td><td><span className="department-tag">{person.department}</span></td><td>{person.designation || "Faculty"}</td><td>{person.phone || "—"}</td><td><div className="actions"><button className="action-btn" title="Edit" onClick={() => {setSelected(person);setModalOpen(true);}}><Pencil size={16}/></button><button className="action-btn danger" title="Delete" onClick={() => removeFaculty(person)}><Trash2 size={16}/></button></div></td></tr>)}
            </tbody></table></div>
            <div className="table-footer"><span>Showing <strong>{faculty.length}</strong> faculty record(s)</span><span>Data stored in MongoDB</span></div>
          </section>
        </> : <section className="panel attendance-panel">
          <div className="panel-heading"><div><h2>Daily attendance</h2><p>Select a date and update each faculty member's status.</p></div><label className="date-control"><CalendarDays size={17}/><input type="date" value={date} onChange={e => setDate(e.target.value)}/></label></div>
          <div className="attendance-summary"><div><span className="summary-dot present"></span>Present <strong>{present}</strong></div><div><span className="summary-dot absent"></span>Absent <strong>{absent}</strong></div><div><span className="summary-dot leave"></span>Leave <strong>{leave}</strong></div></div>
          {faculty.length === 0 ? <div className="empty-state">Add faculty members before marking attendance.</div> : <div className="attendance-list">{faculty.map(person => <div className="attendance-row" key={person._id}><div className="person-cell"><div className="avatar lavender">{initials(person.name)}</div><div><strong>{person.name}</strong><small>{person.department}</small></div></div><div className="status-options">{["Present","Absent","Leave"].map(status => <button key={status} className={`status-btn ${status.toLowerCase()} ${attendanceStatus[person._id] === status ? "chosen" : ""}`} onClick={() => saveStatus(person,status)}>{status}</button>)}</div></div>)}</div>}
        </section>}
        <footer className="footer"><span>FacultyFlow <span className="footer-sep">·</span> MERN assessment project</span><span>Built with React, Express & MongoDB</span></footer>
      </div>
    </main>
    {modalOpen && <FacultyForm selected={selected} onClose={() => setModalOpen(false)} onSave={saveFaculty}/>}
    {toast && <div className="toast"><Check size={17}/>{toast}</div>}
  </div>;
}
