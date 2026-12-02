import { Role } from "./api";

const HEADER = ["title", "agency", "tier", "location", "work_mode", "category", "source", "new", "found_in_run", "my_status", "url"];

// Scraped text goes into Excel/Sheets: stop cells that start with = + - @ from running as formulas.
function cell(v: string | number | null | undefined): string {
  let s = v == null ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** Download these roles as a CSV file (same columns as /api/roles.csv). */
export function downloadRolesCsv(roles: Role[], filename: string) {
  const rows = roles.map((r) => [
    r.title, r.agency.name, r.agency.tier, r.location, r.work_mode, r.category, r.source.label,
    r.is_new ? "yes" : "", r.first_seen_run ?? "", r.my.status ?? "", r.url,
  ]);
  const text = "﻿" + [HEADER, ...rows].map((row) => row.map(cell).join(",")).join("\r\n") + "\r\n";
  const url = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
