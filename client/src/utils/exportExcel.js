import * as XLSX from 'xlsx';

/**
 * Auto-compute reasonable column widths from row keys & values
 */
const computeColumnWidths = (rows) => {
  if (!Array.isArray(rows) || rows.length === 0) return [];
  const keys = Object.keys(rows[0]);
  return keys.map((key) => {
    const maxLen = Math.max(
      key.length,
      ...rows.slice(0, 100).map((row) => String(row[key] ?? '').length)
    );
    return { wch: Math.min(Math.max(maxLen + 3, 12), 42) };
  });
};

/**
 * Export multiple named sheets into a single .xlsx Excel workbook
 * @param {Object<string, Array<Object>>} sheetsMap
 * @param {string} fileName
 */
export const exportWorkbook = (sheetsMap, fileName = 'LankaCraft-Report.xlsx') => {
  const wb = XLSX.utils.book_new();

  Object.entries(sheetsMap).forEach(([sheetName, rows]) => {
    const safeRows = Array.isArray(rows) && rows.length > 0 ? rows : [{ Info: 'No records available' }];
    const ws = XLSX.utils.json_to_sheet(safeRows);
    ws['!cols'] = computeColumnWidths(safeRows);
    XLSX.utils.book_append_sheet(wb, ws, sheetName.slice(0, 31));
  });

  XLSX.writeFile(wb, fileName);
};

/**
 * Export a single array of objects as an .xlsx Excel file
 */
export const exportSingleSheet = (rows, sheetName = 'Data', fileName = 'LankaCraft-Export.xlsx') => {
  exportWorkbook({ [sheetName]: rows }, fileName);
};
