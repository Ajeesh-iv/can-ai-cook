export interface ExportLog {
  log_date: string;
  meal_type: string;
  description: string;
  calories: number | null;
  protein: number | null;
  carbs: number | null;
  fat: number | null;
  health_rating: string | null;
  verdict: string | null;
  tips: string[];
}

const escapeCsv = (value: unknown) => {
  const text = value === null || value === undefined ? "" : String(value);
  return `"${text.replace(/"/g, '""')}"`;
};

export const exportDiaryCsv = (logs: ExportLog[]) => {
  const header = [
    "Date",
    "Meal",
    "Description",
    "Calories",
    "Protein (g)",
    "Carbs (g)",
    "Fat (g)",
    "Health rating",
    "AI verdict",
    "AI tips",
  ];
  const rows = logs.map((l) => [
    l.log_date,
    l.meal_type,
    l.description,
    l.calories ?? "",
    l.protein ?? "",
    l.carbs ?? "",
    l.fat ?? "",
    l.health_rating ?? "",
    l.verdict ?? "",
    (l.tips || []).join(" | "),
  ]);
  const csv = [header, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\r\n");

  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `food-diary-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const exportDiaryPdf = (logs: ExportLog[]) => {
  const byDate = logs.reduce<Record<string, ExportLog[]>>((acc, log) => {
    (acc[log.log_date] ||= []).push(log);
    return acc;
  }, {});

  const sections = Object.entries(byDate)
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .map(([date, entries]) => {
      const totals = entries.reduce(
        (acc, l) => ({
          calories: acc.calories + (l.calories || 0),
          protein: acc.protein + (l.protein || 0),
          carbs: acc.carbs + (l.carbs || 0),
          fat: acc.fat + (l.fat || 0),
        }),
        { calories: 0, protein: 0, carbs: 0, fat: 0 }
      );
      const rows = entries
        .map(
          (l) => `<tr>
            <td class="meal">${escapeHtml(l.meal_type)}</td>
            <td>
              <strong>${escapeHtml(l.description)}</strong>
              ${l.verdict ? `<div class="verdict">${escapeHtml(l.verdict)}</div>` : ""}
              ${
                l.tips?.length
                  ? `<ul>${l.tips.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>`
                  : ""
              }
            </td>
            <td>${escapeHtml(l.health_rating || "-")}</td>
            <td class="num">${l.calories ?? "-"}</td>
            <td class="num">${l.protein ?? "-"}</td>
            <td class="num">${l.carbs ?? "-"}</td>
            <td class="num">${l.fat ?? "-"}</td>
          </tr>`
        )
        .join("");
      return `<section>
        <h2>${escapeHtml(date)}</h2>
        <table>
          <thead>
            <tr><th>Meal</th><th>Food &amp; AI summary</th><th>Rating</th><th>Kcal</th><th>Protein</th><th>Carbs</th><th>Fat</th></tr>
          </thead>
          <tbody>${rows}</tbody>
          <tfoot>
            <tr>
              <td colspan="3"><strong>Day total</strong></td>
              <td class="num"><strong>${Math.round(totals.calories)}</strong></td>
              <td class="num"><strong>${Math.round(totals.protein)}g</strong></td>
              <td class="num"><strong>${Math.round(totals.carbs)}g</strong></td>
              <td class="num"><strong>${Math.round(totals.fat)}g</strong></td>
            </tr>
          </tfoot>
        </table>
      </section>`;
    })
    .join("");

  const html = `<!DOCTYPE html><html><head><meta charset="utf-8" />
    <title>Food Diary &amp; Nutrition Summary</title>
    <style>
      body { font-family: Georgia, 'Times New Roman', serif; color: #2b2b2b; margin: 32px; }
      h1 { font-size: 26px; margin-bottom: 4px; }
      .sub { color: #666; font-size: 13px; margin-bottom: 24px; }
      h2 { font-size: 17px; margin: 24px 0 8px; border-bottom: 1px solid #ddd; padding-bottom: 4px; }
      table { width: 100%; border-collapse: collapse; font-size: 12px; font-family: Helvetica, Arial, sans-serif; }
      th { text-align: left; background: #f4f1ea; padding: 6px; }
      td { padding: 6px; border-bottom: 1px solid #eee; vertical-align: top; }
      td.num, th:nth-child(n+4) { text-align: right; }
      td.meal { text-transform: capitalize; white-space: nowrap; }
      .verdict { color: #555; margin-top: 4px; }
      ul { margin: 4px 0 0 16px; padding: 0; color: #666; }
      section { page-break-inside: avoid; }
      @media print { body { margin: 12mm; } }
    </style></head><body>
    <h1>Food Diary &amp; AI Nutrition Summary</h1>
    <div class="sub">Exported ${new Date().toLocaleString()}</div>
    ${sections || "<p>No entries yet.</p>"}
    <script>window.onload = function () { window.print(); }<\/script>
  </body></html>`;

  const win = window.open("", "_blank", "width=900,height=1000");
  if (!win) return false;
  win.document.write(html);
  win.document.close();
  return true;
};
