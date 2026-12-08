# Google Sheets setup

The Students page uses Google sign-in and the Google Picker to select a private spreadsheet. Google grants the browser access only to files the signed-in user can access and explicitly selects with this app (`drive.file` scope). Keep the school spreadsheet private and share it only with administrators.

## Create and configure the Google Cloud project

1. Create or choose a project in [Google Cloud Console](https://console.cloud.google.com/).
2. Enable the **Google Sheets API**, **Google Drive API**, and **Google Picker API**.
3. Configure the Google Auth Platform consent screen and add the `https://www.googleapis.com/auth/drive.file` scope. During development, add the admin Google accounts as test users. For public deployment, configure the consent screen and complete any Google verification that applies.
4. Create an **API key**. Restrict it to your app's website origins and `https://docs.google.com/*`; restrict API usage to Google Picker API and Google Drive API.
5. Create an **OAuth client ID** of type **Web application**. Add `http://localhost:5173` under authorized JavaScript origins, plus the production origin when deployed.
6. Find the project's numeric **Project number** in Google Cloud settings. This is the Picker App ID.

## Create the private sheet

1. Create a private Google spreadsheet and add a tab named exactly `Students`.
2. Set its first row to these exact column headers:

   | id | name | detail |
   | --- | --- | --- |

3. In Google Drive, share the sheet only with the school administrator Google accounts, giving admins **Editor** access. Do **not** enable link sharing or publish it to the web.
4. Copy the spreadsheet ID from its URL. It is the text between `/d/` and `/edit`.

The app reads and writes only the configured spreadsheet's `Students` tab. Keep the `id` column; the app uses it to update and remove the correct records. The app rejects other spreadsheets selected in the Picker.

## Configure and run this app

1. Copy `.env.example` to `.env.local`.
2. Set the OAuth client ID, restricted API key, numeric project number, and spreadsheet ID:

   ```env
   VITE_GOOGLE_CLIENT_ID=your-web-oauth-client-id.apps.googleusercontent.com
   VITE_GOOGLE_API_KEY=your-restricted-google-api-key
   VITE_GOOGLE_APP_ID=your-google-cloud-project-number
   VITE_GOOGLE_SHEET_ID=your-private-school-spreadsheet-id
   ```

3. Restart the Vite server with `npm run dev`.
4. Open **Students**, choose **Continue with Google**, then select the configured private school spreadsheet in the Picker. The app rejects any other spreadsheet.

The OAuth client ID and restricted API key are browser credentials, not passwords. Do not add a Google client secret, service account key, or student names to environment variables or source code. The app keeps the access token in memory and clears it when you sign out.

## Previous browser-only student records

If the previous version has student records in that browser, sign in, select the private sheet, and use **Import previous records**. The browser copy is removed after the records are appended to the sheet.
