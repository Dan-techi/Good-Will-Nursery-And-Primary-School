import { useState } from "react";
import useRecords from "../hooks/useRecords.js";

const DIRECTORY_CONFIG = {
  staff: {
    title: "Staff",
    singular: "staff member",
    heading: "Staff directory",
    description: "Meet the people who help our school community thrive.",
    fieldLabel: "Role / department",
    fieldPlaceholder: "e.g. Science teacher",
    addLabel: "Add staff member",
    searchPlaceholder: "Search staff",
    emptyTitle: "No staff listed yet",
    emptyDescription: "Add a team member using the form to get started.",
    emptyIcon: "✿",
    listTitle: "All staff",
    tableHeader: "Role / department",
    noResults: "No staff match your search.",
    eyebrow: "OUR TEAM",
  },
};

export default function Directory({ type }) {
  const config = DIRECTORY_CONFIG[type];
  const [records, setRecords] = useRecords(type);
  const [query, setQuery] = useState("");
  const [name, setName] = useState("");
  const [detail, setDetail] = useState("");
  const [editingId, setEditingId] = useState(null);
  const visibleRecords = records.filter((record) =>
    `${record.name} ${record.detail}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())
  );

  function resetForm() {
    setEditingId(null);
    setName("");
    setDetail("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return;
    const updated = editingId
      ? records.map((record) => record.id === editingId ? { ...record, name: cleanName, detail: detail.trim() } : record)
      : [...records, { id: crypto.randomUUID(), name: cleanName, detail: detail.trim() }];
    setRecords(updated);
    resetForm();
  }

  function editRecord(record) {
    setEditingId(record.id);
    setName(record.name);
    setDetail(record.detail);
    document.getElementById("record-name")?.focus();
  }

  function deleteRecord(record) {
    if (!window.confirm(`Remove ${record.name} from the directory?`)) return;
    setRecords(records.filter((item) => item.id !== record.id));
    if (editingId === record.id) resetForm();
  }

  return (
    <main>
      <section className={`page-hero directory-hero${type === "staff" ? " staff-hero" : ""}`}>
        <p className="eyebrow">{config.eyebrow}</p><h1>{config.heading}</h1>
        <p>{config.description}</p>
      </section>
      <section className="directory-content">
        <div className="directory-toolbar">
          <div><p className="eyebrow">SCHOOL COMMUNITY</p><h2>{config.title} <span className="total-badge">{records.length}</span></h2></div>
          <label className="search-box">
            <span className="visually-hidden">Search {config.title.toLowerCase()}</span>
            <span aria-hidden="true">⌕</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={config.searchPlaceholder} />
          </label>
        </div>
        <div className="record-layout">
          <section className="record-list-panel">
            <div className="list-heading"><h3>{config.listTitle}</h3><span>{visibleRecords.length} {visibleRecords.length === 1 ? "record" : "records"}</span></div>
            <div className="table-wrap">
              <table>
                <thead><tr><th scope="col">Name</th><th scope="col">{config.tableHeader}</th><th scope="col"><span className="visually-hidden">Actions</span></th></tr></thead>
                <tbody>
                  {visibleRecords.map((record) => (
                    <tr key={record.id}>
                      <td>{record.name}</td><td>{record.detail || "—"}</td>
                      <td className="actions-cell"><div className="row-actions">
                        <button className="row-action" type="button" onClick={() => editRecord(record)}>Edit</button>
                        <button className="row-action row-action-delete" type="button" onClick={() => deleteRecord(record)}>Delete</button>
                      </div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {records.length === 0 ? (
              <div className="empty-state"><span aria-hidden="true">{config.emptyIcon}</span><h3>{config.emptyTitle}</h3><p>{config.emptyDescription}</p></div>
            ) : visibleRecords.length === 0 ? <p className="no-results">{config.noResults}</p> : null}
          </section>
          <aside className="form-panel">
            <p className="eyebrow">DIRECTORY TOOLS</p><h3>{editingId ? `Edit ${config.singular}` : `Add a ${config.singular}`}</h3>
            <form onSubmit={handleSubmit}>
              <label htmlFor="record-name">{config.singular === "student" ? "Student name" : "Staff member's name"} <span aria-hidden="true">*</span></label>
              <input id="record-name" name="name" type="text" maxLength="100" placeholder={config.singular === "student" ? "e.g. Alex Morgan" : "e.g. Jamie Lee"} value={name} onChange={(event) => setName(event.target.value)} required />
              <label htmlFor="record-detail">{config.fieldLabel} <span className="optional">(optional)</span></label>
              <input id="record-detail" name="detail" type="text" maxLength="80" placeholder={config.fieldPlaceholder} value={detail} onChange={(event) => setDetail(event.target.value)} />
              <div className="form-actions">
                <button className="button button-primary" type="submit">{editingId ? "Save changes" : config.addLabel}</button>
                {editingId && <button className="button button-quiet" type="button" onClick={resetForm}>Cancel</button>}
              </div>
            </form>
            <p className="form-note">Directory entries are saved in this browser on this device.</p>
          </aside>
        </div>
      </section>
    </main>
  );
}
