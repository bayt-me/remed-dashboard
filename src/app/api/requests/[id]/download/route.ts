import { NextResponse } from "next/server";
import ExcelJS from "exceljs";
import { fetchRequestExport } from "@/lib/data";

function escapeCsvCell(value: unknown): string {
  if (value === null || value === undefined) return "";
  const str = String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const data = await fetchRequestExport(id);
    const filenameBase = `remed-export-${id.slice(0, 8)}`;

    if (data.format === "XLSX") {
      const workbook = new ExcelJS.Workbook();
      workbook.creator = "REMED Dashboard";
      workbook.created = new Date();

      const sheet = workbook.addWorksheet("Aggregated Data (k>=5)");
      sheet.columns = data.columns.map((col) => ({
        header: col,
        key: col,
        width: Math.max(16, col.length + 4),
      }));

      for (const row of data.rows) {
        sheet.addRow(row);
      }

      sheet.getRow(1).font = { bold: true };

      const metaSheet = workbook.addWorksheet("Privacy Metadata");
      metaSheet.addRow(["Field", "Value"]);
      metaSheet.addRow(["Request ID", data.request_id]);
      metaSheet.addRow(["Privacy Policy", "De-identified, k-anonymity (k >= 5)"]);
      metaSheet.addRow(["Exported Rows", data.row_count]);
      metaSheet.addRow(["Suppressed Groups (k < 5)", data.hidden_groups]);
      metaSheet.addRow(["Generated At (UTC)", new Date().toISOString()]);

      const buffer = await workbook.xlsx.writeBuffer();
      return new NextResponse(Buffer.from(buffer), {
        status: 200,
        headers: {
          "Content-Type":
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "Content-Disposition": `attachment; filename="${filenameBase}.xlsx"`,
          "X-REMED-Hidden-Groups": String(data.hidden_groups),
        },
      });
    }

    const headerLine = data.columns.map(escapeCsvCell).join(",");
    const dataLines = data.rows.map((row) =>
      data.columns.map((col) => escapeCsvCell(row[col])).join(",")
    );
    const csv = [headerLine, ...dataLines].join("\r\n");

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filenameBase}.csv"`,
        "X-REMED-Hidden-Groups": String(data.hidden_groups),
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to generate export.";
    const status = message.toLowerCase().includes("forbidden") ? 403 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
