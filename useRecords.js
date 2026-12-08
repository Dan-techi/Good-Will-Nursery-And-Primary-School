import { useState } from "react";

const STORAGE_KEYS = {
  staff: "goodwill-school-staff",
};

function readRecords(type) {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEYS[type]);
    if (!stored) return [];
    const records = JSON.parse(stored);
    if (!Array.isArray(records)) throw new Error("Stored directory data is not a list.");
    return records.filter(
      (record) =>
        record &&
        typeof record.id === "string" &&
        typeof record.name === "string" &&
        typeof record.detail === "string"
    );
  } catch (error) {
    console.error("Could not read the directory from this browser.", error);
    return [];
  }
}

function saveRecords(type, records) {
  try {
    window.localStorage.setItem(STORAGE_KEYS[type], JSON.stringify(records));
    return true;
  } catch (error) {
    console.error("Could not save the directory in this browser.", error);
    window.alert("Your changes could not be saved in this browser. Check available storage and try again.");
    return false;
  }
}

export default function useRecords(type) {
  const [records, setRecords] = useState(() => readRecords(type));

  function updateRecords(nextRecords) {
    if (saveRecords(type, nextRecords)) setRecords(nextRecords);
  }

  return [records, updateRecords];
}
