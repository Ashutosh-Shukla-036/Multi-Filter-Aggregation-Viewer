const XLSX = require('xlsx');

function normalizeKey(key) {
  if (!key) return '';
  return String(key).trim();
}

function parseNumber(val) {
  if (val === undefined || val === null || val === '') return undefined;
  const n = Number(val);
  return Number.isFinite(n) ? n : undefined;
}

function parseDate(val) {
  if (!val) return undefined;
  // Excel dates can be stored as numbers; XLSX handles conversion in sheet_to_json with cellDates option
  const d = new Date(val);
  return isNaN(d.getTime()) ? undefined : d;
}

function mapRow(row) {
  // Accept both 'ArticleNo' and 'Article No' keys
  const articleNo = row['ArticleNo'] ?? row['Article No'];

  return {
    xnMemoDate: parseDate(row['XnMemoDate']),
    departmentShortName: normalizeKey(row['DepartmentShortName']),
    categoryShortName: normalizeKey(row['CategoryShortName']),
    categoryFilter: normalizeKey(row['Category Filter']),
    branchAlias: normalizeKey(row['BranchAlias']),
    branchFilter: normalizeKey(row['Branch Filter']),
    supplierAlias: normalizeKey(row['SupplierAlias']),
    supplierFilter: normalizeKey(row['Supplier Filter']),
    supplierName: normalizeKey(row['SupplierName']),
    supplierCity: normalizeKey(row['SupplierCity']),
    articleNo: normalizeKey(articleNo),
    para1Name: normalizeKey(row['Para1Name']),
    printType: normalizeKey(row['Para2Name']), // mapped
    para2Index: normalizeKey(row['Para2Index']),
    fabric: normalizeKey(row['Fabric']),
    subFabric: normalizeKey(row['SubFabric']),
    concept: normalizeKey(row['Concept']),
    itemId: normalizeKey(row['ItemId']),
    itemMRP: parseNumber(row['ItemMRP']),
    property: normalizeKey(row['Property']),
    para3Name: normalizeKey(row['Para3Name']),
    para4Name: normalizeKey(row['Para4Name']),
    purDate: parseDate(row['PurDate']),
    netSlsQty: parseNumber(row['NetSlsQty']),
    netAmount: parseNumber(row['NetAmount']),
    netSlsCostValue: parseNumber(row['NetSlsCostValue']),
    slsExtCostValue: parseNumber(row['SlsExtCostValue']),
  };
}

function readFromWorkbook(wb) {
  const ws = wb.Sheets[wb.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json(ws, { defval: '', raw: false });
  return rows.map(mapRow);
}

function readExcelToObjects(filepath) {
  const wb = XLSX.readFile(filepath);
  return readFromWorkbook(wb);
}

function readExcelBufferToObjects(buffer) {
  const wb = XLSX.read(buffer, { type: 'buffer' });
  return readFromWorkbook(wb);
}

module.exports = { readExcelToObjects, readExcelBufferToObjects };
