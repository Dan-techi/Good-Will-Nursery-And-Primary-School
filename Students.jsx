import { useState } from "react";
import StudentDirectory from "../components/StudentDirectory.jsx";
import { useGoogle } from "../auth/GoogleContext.jsx";

function AccessMessage({ title, children }) {
  return (
    <main className="auth-page">
      <section className="auth-panel">
        <p className="eyebrow">STUDENT DIRECTORY</p>
        <h1>{title}</h1>
        {children}
      </section>
    </main>
  );
}

export default function Students() {
  const {
    isConfigured,
    librariesReady,
    librariesError,
    schoolSpreadsheetId,
    accessToken,
    spreadsheet,
    setSpreadsheet,
    signIn,
    signOut,
    chooseSpreadsheet,
  } = useGoogle();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleSignIn() {
    setError("");
    setBusy(true);
    try {
      await signIn();
    } catch (signInError) {
      console.error("Could not connect to Google.", signInError);
      setError(signInError.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleChooseSpreadsheet() {
    setError("");
    setBusy(true);
    try {
      const selected = await chooseSpreadsheet();
      if (selected && selected.id !== schoolSpreadsheetId) {
        throw new Error("Select the school's configured private spreadsheet.");
      }
      if (selected) setSpreadsheet(selected);
    } catch (pickerError) {
      console.error("Could not select the Google Sheet.", pickerError);
      setError(pickerError.message);
    } finally {
      setBusy(false);
    }
  }

  if (!isConfigured) {
    return (
      <AccessMessage title="Set up Google Sheets access">
        <p>Configure Google OAuth, the Picker API, and the private school spreadsheet using <code>GOOGLE_SHEETS_SETUP.md</code>.</p>
      </AccessMessage>
    );
  }

  if (librariesError) {
    return (
      <AccessMessage title="Google services unavailable">
        <p className="auth-error" role="alert">{librariesError}</p>
      </AccessMessage>
    );
  }

  if (!librariesReady) {
    return <AccessMessage title="Loading Google sign-in"><p>Please wait while Google services load.</p></AccessMessage>;
  }

  if (!accessToken) {
    return (
      <AccessMessage title="Admin sign in">
        <p>Sign in with the Google account that has access to the private school spreadsheet.</p>
        {error && <p className="auth-error" role="alert">{error}</p>}
        <button className="button button-primary" type="button" onClick={handleSignIn} disabled={busy}>
          {busy ? "Connecting..." : "Continue with Google"}
        </button>
      </AccessMessage>
    );
  }

  if (!spreadsheet) {
    return (
      <AccessMessage title="Choose the school spreadsheet">
        <p>Select the private student spreadsheet from your Google Drive. Only accounts with permission to that file can access its records.</p>
        {error && <p className="auth-error" role="alert">{error}</p>}
        <button className="button button-primary" type="button" onClick={handleChooseSpreadsheet} disabled={busy}>
          {busy ? "Opening Google Drive..." : "Select spreadsheet"}
        </button>
        <button className="button button-quiet" type="button" onClick={signOut}>Sign out</button>
      </AccessMessage>
    );
  }

  return (
    <StudentDirectory
      key={spreadsheet.id}
      accessToken={accessToken}
      spreadsheet={spreadsheet}
      onSignOut={signOut}
      onChooseAnother={() => setSpreadsheet(null)}
      onReconnect={signIn}
    />
  );
}
