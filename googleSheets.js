const SHEETS_API = "https://sheets.googleapis.com/v4/spreadsheets";
const STUDENTS_RANGE = "Students!A:C";
const HEADERS = ["id", "name", "detail"];

async function requestSheetsApi(url, accessToken, options = {}) {
  let response;
  try {
    response = await fetch(url, {
      ...options,
      headers: {
        Authorization: `Bearer ${accessToken}`,
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers,
      },
    });
  } catch (error) {
    throw new Error(`Could not connect to Google Sheets: ${error.message}`);
  }

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(result.error?.message || `Google Sheets returned HTTP ${response.status}.`);
    error.status = response.status;
    throw error;
  }
  return result;
}

function valuesUrl(spreadsheetId, range, method = "") {
  return `${SHEETS_API}/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(range)}${method}`;
}

export async function loadStudents(accessToken, spreadsheetId) {
  const result = await requestSheetsApi(
    valuesUrl(spreadsheetId, STUDENTS_RANGE),
    accessToken
  );
  const rows = result.values || [];
  const headers = rows[0] || [];
  if (!HEADERS.every((header, index) => headers[index] === header)) {
    throw new Error('The selected spreadsheet needs a tab named "Students" with the first row: id, name, detail.');
  }

  return rows.slice(1).flatMap((row, index) => {
    const [id, name, detail = ""] = row;
    if (typeof id !== "string" || !id || typeof name !== "string" || !name.trim()) return [];
    return [{
      id,
      name,
      detail: typeof detail === "string" ? detail : String(detail),
      rowNumber: index + 2,
    }];
  });
}

export async function appendStudents(accessToken, spreadsheetId, records) {
  if (!records.length) return;
  await requestSheetsApi(
    `${valuesUrl(spreadsheetId, STUDENTS_RANGE, ":append")}?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
    accessToken,
    {
      method: "POST",
      body: JSON.stringify({
        majorDimension: "ROWS",
        values: records.map((record) => [record.id, record.name, record.detail]),
      }),
    }
  );
}

export async function updateStudent(accessToken, spreadsheetId, rowNumber, record) {
  const range = `Students!A${rowNumber}:C${rowNumber}`;
  await requestSheetsApi(
    `${valuesUrl(spreadsheetId, range)}?valueInputOption=RAW`,
    accessToken,
    {
      method: "PUT",
      body: JSON.stringify({
        majorDimension: "ROWS",
        values: [[record.id, record.name, record.detail]],
      }),
    }
  );
}

export async function clearStudentRow(accessToken, spreadsheetId, rowNumber) {
  const range = `Students!A${rowNumber}:C${rowNumber}`;
  await requestSheetsApi(valuesUrl(spreadsheetId, range, ":clear"), accessToken, {
    method: "POST",
    body: "{}",
  });
}
