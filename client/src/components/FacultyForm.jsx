import React,{ useEffect, useState } from "react";
import { X } from "lucide-react";

const empty = { name: "", email: "", department: "", phone: "", designation: "Faculty" };

export default function FacultyForm({ selected, onClose, onSave }) {
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(selected ? {
      name: selected.name || "", email: selected.email || "", department: selected.department || "",
      phone: selected.phone || "", designation: selected.designation || "Faculty"
    } : empty);
    setError("");
  }, [selected]);

  function change(event) {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    if (form.name.trim().length < 2) return setError("Name must contain at least 2 characters.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setError("Enter a valid email address.");
    if (!form.department.trim()) return setError("Department is required.");
    setSaving(true);
    try {
      await onSave({ ...form, name: form.name.trim(), email: form.email.trim(), department: form.department.trim() });
      onClose();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }

  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <section className="modal">
      <div className="modal-head"><div><span className="eyebrow">{selected ? "UPDATE RECORD" : "NEW RECORD"}</span><h2>{selected ? "Edit faculty" : "Add faculty"}</h2></div><button className="icon-btn" onClick={onClose} aria-label="Close"><X size={19}/></button></div>
      <form onSubmit={submit} className="faculty-form">
        <label>Full name *<input name="name" value={form.name} onChange={change} placeholder="e.g. Ananya Rao" maxLength="80" required /></label>
        <label>Email address *<input name="email" type="email" value={form.email} onChange={change} placeholder="name@college.edu" required /></label>
        <div className="form-row">
          <label>Department *<input name="department" value={form.department} onChange={change} placeholder="Computer Science" required /></label>
          <label>Phone<input name="phone" value={form.phone} onChange={change} placeholder="Phone number" /></label>
        </div>
        <label>Designation<input name="designation" value={form.designation} onChange={change} placeholder="Assistant Professor" /></label>
        {error && <p className="form-error">{error}</p>}
        <div className="modal-actions"><button type="button" className="btn btn-light" onClick={onClose}>Cancel</button><button className="btn btn-primary" disabled={saving}>{saving ? "Saving..." : selected ? "Save changes" : "Add faculty"}</button></div>
      </form>
    </section>
  </div>;
}
