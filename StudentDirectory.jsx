import { useEffect, useState } from "react";
import {
  appendStudents,
  clearStudentRow,
  loadStudents,
  updateStudent,
} from "../lib/googleSheets.js";

const LEGACY_STUDENT_KEY = "goodwill-school-students";

function readLegacyStudents() {
  try {
    const stored = window.localStorage.getItem(LEGACY_STUDENT_KEY);
    if (!stored) return { records: [], error: "" };
    const records = JSON.parse(stored);
    if (!Array.isArray(records)) throw new Error("Old student data is not a list.");
    return {
      records: records
        .filter((record) => record && typeof record.name === "string")
        .map((record) => ({
          name: record.name.trim(),
          detail: typeof record.detail === "string" ? record.detail.trim() : "",
        }))
        .filter((record) => record.name.length > 0 && record.name.length <= 100 && record.detail.length <= 80),
      error: "",
    };
  } catch (error) {
    console.error("Could not read the previous browser-based student list.", error);
    return { records: [], error: error.message };
  }
}

export default function StudentDirectory({
  accessToken,
  spreadsheet,
  onSignOut,
  onChooseAnother,
  onReconnect,
}) {
  const [records, setRecords] = useState([]);
  const [query, setQuery] = useState("");
  const [name, setName] = useState("");
  const [detail, setDetail] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [errorStatus, setErrorStatus] = useState(0);
  const [notice, setNotice] = useState("");
  const [legacy, setLegacy] = useState(readLegacyStudents);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    setErrorStatus(0);
    setRecords([]);
    loadStudents(accessToken, spreadsheet.id)
      .then((loadedRecords) => {
        if (active) setRecords(loadedRecords);
      })
      .catch((loadError) => {
        if (!active) return;
        console.error("Could not load student records from Google Sheets.", loadError);
        if (loadError.status === 401 || loadError.status === 403) setRecords([]);
        setError(loadError.message);
        setErrorStatus(loadError.status || 0);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [accessToken, spreadsheet.id]);

  const visibleRecords = records.filter((record) =>
    `${record.name} ${record.detail}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())
  );

  function resetForm() {
    setEditingId(null);
    setName("");
    setDetail("");
  }

  function reportError(message, status = 0) {
    if (status === 401 || status === 403) setRecords([]);
    setError(message);
    setErrorStatus(status);
  }

  async function reconnectGoogle() {
    setError("");
    setSaving(true);
    try {
      await onReconnect();
    } catch (reconnectError) {
      console.error("Could not reconnect Google.", reconnectError);
      reportError(reconnectError.message);
    } finally {
      setSaving(false);
    }
  }

  async function refreshRecords() {
    const freshRecords = await loadStudents(accessToken, spreadsheet.id);
    setRecords(freshRecords);
    setErrorStatus(0);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return;
    setError("");
    setNotice("");
    setSaving(true);
    try {
      const values = { name: cleanName, detail: detail.trim() };
      if (editingId) {
        const freshRecords = await loadStudents(accessToken, spreadsheet.id);
        const currentRecord = freshRecords.find((record) => record.id === editingId);
        if (!currentRecord) throw new Error("This student record has changed or was removed. Refresh and try again.");
        await updateStudent(accessToken, spreadsheet.id, currentRecord.rowNumber, {
          ...values,
          id: editingId,
        });
      } else {
        await appendStudents(accessToken, spreadsheet.id, [{
          ...values,
          id: crypto.randomUUID(),
        }]);
      }
      resetForm();
      await refreshRecords();
    } catch (saveError) {
      console.error("Could not save the student record to Google Sheets.", saveError);
      reportError(saveError.message, saveError.status || 0);
    } finally {
      setSaving(false);
    }
  }

  function editRecord(record) {
    setEditingId(record.id);
    setName(record.name);
    setDetail(record.detail);
    document.getElementById("student-name")?.focus();
  }

  async function deleteRecord(record) {
    if (!window.confirm(`Remove ${record.name} from the directory?`)) return;
    setError("");
    setNotice("");
    setSaving(true);
    try {
      const freshRecords = await loadStudents(accessToken, spreadsheet.id);
      const currentRecord = freshRecords.find((item) => item.id === record.id);
      if (!currentRecord) throw new Error("This student record has changed or was already removed.");
      await clearStudentRow(accessToken, spreadsheet.id, currentRecord.rowNumber);
      if (editingId === record.id) resetForm();
      await refreshRecords();
    } catch (deleteError) {
      console.error("Could not delete the student record from Google Sheets.", deleteError);
      reportError(deleteError.message, deleteError.status || 0);
    } finally {
      setSaving(false);
    }
  }

  async function importLegacyRecords() {
    if (!legacy.records.length || !window.confirm(`Import ${legacy.records.length} student records saved in this browser?`)) return;
    setError("");
    setNotice("");
    setSaving(true);
    try {
      const rows = legacy.records.map((record) => ({ ...record, id: crypto.randomUUID() }));
      await appendStudents(accessToken, spreadsheet.id, rows);
      try {
        window.localStorage.removeItem(LEGACY_STUDENT_KEY);
        setLegacy({ records: [], error: "" });
        setNotice("Previous student records were imported and removed from this browser.");
      } catch (storageError) {
        console.error("Imported records, but could not clear old browser data.", storageError);
        setLegacy({ ...legacy, records: [] });
        setNotice("Records were imported, but old copies could not be removed from this browser. Clear the browser's goodwill-school-students storage entry.");
      }
      await refreshRecords();
    } catch (importError) {
      console.error("Could not import previous student records.", importError);
      reportError(importError.message, importError.status || 0);
    } finally {
      setSaving(false);
    }
  }

  const signedOutError = errorStatus === 401;
  const permissionError = errorStatus === 403;

  return (
    <main>
      <section className="page-hero directory-hero">
        <p className="eyebrow">PRIVATE SCHOOL SHEET</p>
        <h1>Student directory</h1>
        <p>Manage student records in the Google Sheet shared with your administrator account.</p>
      </section>
      <section className="directory-content">
        <div className="student-admin-bar">
          <span>Connected to {spreadsheet.name}</span>
          <button className="button button-quiet" type="button" onClick={onChooseAnother}>Choose another sheet</button>
          <button className="button button-quiet" type="button" onClick={onSignOut}>Sign out</button>
        </div>
        {legacy.error && <p className="auth-error" role="alert">Could not read previous browser data: {legacy.error}</p>}
        {!loading && !error && legacy.records.length > 0 && (
          <div className="legacy-import">
            <p>This browser has {legacy.records.length} student record(s) from the previous version of the site.</p>
            <button className="button button-outline" type="button" onClick={importLegacyRecords} disabled={saving}>
              Import previous records
            </button>
          </div>
        )}
        {notice && <p className="auth-notice" role="status">{notice}</p>}
        {error && (
          <div className="api-error">
            <p className="auth-error" role="alert">{error}</p>
            {signedOutError && <button className="button button-quiet" type="button" onClick={reconnectGoogle} disabled={saving}>Reconnect Google</button>}
            {permissionError && <button className="button button-quiet" type="button" onClick={onChooseAnother}>Choose another spreadsheet</button>}
          </div>
        )}
        <div className="directory-toolbar">
          <div><p className="eyebrow">SCHOOL COMMUNITY</p><h2>Students <span className="total-badge">{records.length}</span></h2></div>
          <label className="search-box">
            <span className="visually-hidden">Search students</span>
            <span aria-hidden="true">⌕</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search students" />
          </label>
        </div>
        <div className="record-layout">
          <section className="record-list-panel">
            <div className="list-heading"><h3>All students</h3><span>{visibleRecords.length} {visibleRecords.length === 1 ? "record" : "records"}</span></div>
            <div className="table-wrap">
              <table>
                <thead><tr><th scope="col">Name</th><th scope="col">Class / year</th><th scope="col"><span className="visually-hidden">Actions</span></th></tr></thead>
                <tbody>
                  {visibleRecords.map((record) => (
                    <tr key={record.id}>
                      <td>{record.name}</td><td>{record.detail || "—"}</td>
                      <td className="actions-cell"><div className="row-actions">
                        <button className="row-action" type="button" onClick={() => editRecord(record)} disabled={saving}>Edit</button>
                        <button className="row-action row-action-delete" type="button" onClick={() => deleteRecord(record)} disabled={saving}>Delete</button>
                      </div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {loading ? (
              <p className="empty-state">Loading student records...</p>
            ) : !error && records.length === 0 ? (
              <div className="empty-state"><span aria-hidden="true">✎</span><h3>No students yet</h3><p>Add a student using the form to get started.</p></div>
            ) : !error && visibleRecords.length === 0 ? <p className="no-results">No students match your search.</p> : null}
          </section>
          <aside className="form-panel">
            <p className="eyebrow">DIRECTORY TOOLS</p><h3>{editingId ? "Edit student" : "Add a student"}</h3>
            <form onSubmit={handleSubmit}>
              <label htmlFor="student-name">Student name <span aria-hidden="true">*</span></label>
              <input id="student-name" name="name" type="text" maxLength="100" placeholder="e.g. Alex Morgan" value={name} onChange={(event) => setName(event.target.value)} required />
              <label htmlFor="student-detail">Class / year <span className="optional">(optional)</span></label>
              <input id="student-detail" name="detail" type="text" maxLength="80" placeholder="e.g. Year 6" value={detail} onChange={(event) => setDetail(event.target.value)} />
              <div className="form-actions">
                <button className="button button-primary" type="submit" disabled={saving}>{saving ? "Saving..." : editingId ? "Save changes" : "Add student"}</button>
                {editingId && <button className="button button-quiet" type="button" onClick={resetForm} disabled={saving}>Cancel</button>}
              </div>
            </form>
            <p className="form-note">The spreadsheet itself is private; only accounts with file access can read or change it.</p>
          </aside>
        </div>
      </section>
    </main>
  );
}
