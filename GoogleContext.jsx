import { createContext, useContext, useEffect, useState } from "react";

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;
const APP_ID = import.meta.env.VITE_GOOGLE_APP_ID;
const SCHOOL_SPREADSHEET_ID = import.meta.env.VITE_GOOGLE_SHEET_ID;
const SCOPE = "https://www.googleapis.com/auth/drive.file";
const GIS_SCRIPT = "https://accounts.google.com/gsi/client";
const GAPI_SCRIPT = "https://apis.google.com/js/api.js";

const GoogleContext = createContext(null);
let librariesPromise;

function loadScript(source) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${source}"]`);
    if (existing?.dataset.loaded === "true") {
      resolve();
      return;
    }

    const script = existing || document.createElement("script");
    const handleLoad = () => {
      script.dataset.loaded = "true";
      resolve();
    };
    const handleError = () => reject(new Error(`Could not load Google's library: ${source}`));
    script.addEventListener("load", handleLoad, { once: true });
    script.addEventListener("error", handleError, { once: true });
    if (!existing) {
      script.src = source;
      script.async = true;
      script.defer = true;
      document.head.append(script);
    }
  });
}

function loadGoogleLibraries() {
  if (!librariesPromise) {
    librariesPromise = Promise.all([loadScript(GIS_SCRIPT), loadScript(GAPI_SCRIPT)])
      .then(() => new Promise((resolve, reject) => {
        window.gapi.load("picker", {
          callback: resolve,
          onerror: () => reject(new Error("Could not load Google Picker.")),
          timeout: 10000,
          ontimeout: () => reject(new Error("Loading Google Picker timed out.")),
        });
      }))
      .catch((error) => {
        librariesPromise = null;
        throw error;
      });
  }
  return librariesPromise;
}

export function GoogleProvider({ children }) {
  const isConfigured = Boolean(CLIENT_ID && API_KEY && APP_ID && SCHOOL_SPREADSHEET_ID);
  const [librariesReady, setLibrariesReady] = useState(false);
  const [librariesError, setLibrariesError] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [spreadsheet, setSpreadsheet] = useState(null);

  useEffect(() => {
    if (!isConfigured) return undefined;
    let active = true;
    loadGoogleLibraries()
      .then(() => {
        if (active) setLibrariesReady(true);
      })
      .catch((error) => {
        if (!active) return;
        console.error("Could not initialize Google sign-in and Picker.", error);
        setLibrariesError(error.message);
      });
    return () => {
      active = false;
    };
  }, [isConfigured]);

  function signIn() {
    if (!librariesReady) throw new Error("Google sign-in is still loading.");
    return new Promise((resolve, reject) => {
      const tokenClient = window.google.accounts.oauth2.initTokenClient({
        client_id: CLIENT_ID,
        scope: SCOPE,
        callback: (response) => {
          if (response.error) {
            reject(new Error(response.error_description || response.error));
            return;
          }
          if (!response.access_token) {
            reject(new Error("Google did not return an access token."));
            return;
          }
          setAccessToken(response.access_token);
          resolve(response.access_token);
        },
      });
      tokenClient.requestAccessToken({ prompt: "select_account" });
    });
  }

  function chooseSpreadsheet() {
    if (!accessToken) throw new Error("Sign in with Google before selecting a spreadsheet.");
    return new Promise((resolve, reject) => {
      const view = new window.google.picker.View(window.google.picker.ViewId.DOCS);
      view.setMimeTypes("application/vnd.google-apps.spreadsheet");
      const picker = new window.google.picker.PickerBuilder()
        .setDeveloperKey(API_KEY)
        .setAppId(APP_ID)
        .setOAuthToken(accessToken)
        .addView(view)
        .setCallback((data) => {
          if (data.action === window.google.picker.Action.PICKED) {
            const file = data[window.google.picker.Response.DOCUMENTS][0];
            resolve({
              id: file[window.google.picker.Document.ID],
              name: file[window.google.picker.Document.NAME],
            });
          } else if (data.action === window.google.picker.Action.CANCEL) {
            resolve(null);
          } else if (data.action === "error") {
            reject(new Error("Google Picker could not open the selected spreadsheet."));
          }
        })
        .build();
      picker.setVisible(true);
    });
  }

  function signOut() {
    setAccessToken("");
    setSpreadsheet(null);
  }

  return (
    <GoogleContext.Provider
      value={{
        isConfigured,
        librariesReady,
        librariesError,
        schoolSpreadsheetId: SCHOOL_SPREADSHEET_ID,
        accessToken,
        spreadsheet,
        setSpreadsheet,
        signIn,
        signOut,
        chooseSpreadsheet,
      }}
    >
      {children}
    </GoogleContext.Provider>
  );
}

export function useGoogle() {
  const context = useContext(GoogleContext);
  if (!context) throw new Error("useGoogle must be used inside GoogleProvider.");
  return context;
}
