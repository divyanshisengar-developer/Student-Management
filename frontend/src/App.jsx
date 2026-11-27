import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    roll_no: "", name: "", email: "", course: "BCA", semester: "1"
  });

  async function loadStudents() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API}/students`);
      if (!response.ok) throw new Error("Unable to load students");
      setStudents(await response.json());
    } catch (err) {
      setError(`${err.message}. Check that Docker Compose services are running.`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadStudents(); }, []);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function addStudent(event) {
    event.preventDefault();
    setError("");
    try {
      const response = await fetch(`${API}/students`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Could not add student");
      setForm({ roll_no: "", name: "", email: "", course: "BCA", semester: "1" });
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteStudent(id) {
    if (!window.confirm("Delete this student?")) return;
    try {
      const response = await fetch(`${API}/students/${id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Delete failed");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand-mark">SM</div>
        <div><strong>Student Management</strong><span>Docker learning project</span></div>
        <div className="status"><i /> Services dashboard</div>
      </header>

      <section className="intro">
        <p className="eyebrow">ADMINISTRATION / OVERVIEW</p>
        <h1>Manage your students.</h1>
        <p className="sub">A full-stack starter running with React, Express, MySQL and Docker Compose.</p>
      </section>

      <section className="stats">
        <article className="stat-card"><span>Total students</span><strong>{students.length}</strong><small>Records in MySQL</small></article>
        <article className="stat-card"><span>Backend API</span><strong className="green">Connected</strong><small>Express · Port 5000</small></article>
        <article className="stat-card"><span>Database</span><strong className="green">MySQL</strong><small>Docker service · mysql</small></article>
      </section>

      {error && <div className="alert">{error}</div>}

      <section className="content-grid">
        <article className="panel">
          <div className="panel-heading"><div><p className="eyebrow">NEW RECORD</p><h2>Add a student</h2></div></div>
          <form onSubmit={addStudent} className="student-form">
            <label>Roll number<input name="roll_no" value={form.roll_no} onChange={updateField} placeholder="BCA003" required /></label>
            <label>Full name<input name="name" value={form.name} onChange={updateField} placeholder="Student name" required /></label>
            <label>Email address<input type="email" name="email" value={form.email} onChange={updateField} placeholder="student@example.com" required /></label>
            <div className="two-col">
              <label>Course<input name="course" value={form.course} onChange={updateField} required /></label>
              <label>Semester<input type="number" min="1" max="12" name="semester" value={form.semester} onChange={updateField} required /></label>
            </div>
            <button type="submit">Add student <span>＋</span></button>
          </form>
        </article>

        <article className="panel table-panel">
          <div className="panel-heading">
            <div><p className="eyebrow">DIRECTORY</p><h2>Student records</h2></div>
            <button className="refresh" onClick={loadStudents} type="button">↻ Refresh</button>
          </div>
          {loading ? <p className="muted">Loading students…</p> : students.length === 0 ? <p className="muted">No students yet. Add your first record.</p> : (
            <div className="table-wrap"><table>
              <thead><tr><th>Student</th><th>Roll no.</th><th>Course</th><th>Semester</th><th></th></tr></thead>
              <tbody>{students.map(student => <tr key={student.id}>
                <td><strong>{student.name}</strong><small>{student.email}</small></td>
                <td>{student.roll_no}</td><td>{student.course}</td><td>{student.semester}</td>
                <td><button className="delete" onClick={() => deleteStudent(student.id)} aria-label={`Delete ${student.name}`}>Delete</button></td>
              </tr>)}</tbody>
            </table></div>
          )}
        </article>
      </section>
      <footer>Built to learn containers, images, networks and persistent volumes.</footer>
    </main>
  );
}
