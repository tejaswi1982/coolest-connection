import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import { Connection } from './types';

interface RawRow {
  [key: string]: any;
}

export async function parseFile(file: File): Promise<Connection[]> {
  const fileName = file.name.toLowerCase();
  
  if (fileName.endsWith('.csv')) {
    return parseCSV(file);
  } else if (fileName.endsWith('.xlsx') || fileName.endsWith('.xls')) {
    return parseXLSX(file);
  } else {
    throw new Error('Unsupported file format. Please upload a CSV or XLSX file.');
  }
}

async function parseCSV(file: File): Promise<Connection[]> {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const connections = normalizeRows(results.data as RawRow[]);
          resolve(connections);
        } catch (error) {
          reject(error);
        }
      },
      error: (error) => {
        reject(new Error(`CSV parsing error: ${error.message}`));
      }
    });
  });
}

async function parseXLSX(file: File): Promise<Connection[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json(firstSheet) as RawRow[];
        
        const connections = normalizeRows(rows);
        resolve(connections);
      } catch (error) {
        reject(new Error(`XLSX parsing error: ${error instanceof Error ? error.message : 'Unknown error'}`));
      }
    };
    
    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };
    
    reader.readAsArrayBuffer(file);
  });
}

function normalizeRows(rows: RawRow[]): Connection[] {
  if (rows.length === 0) {
    throw new Error('No data found in file');
  }

  // Find column mappings
  const firstRow = rows[0];
  const columns = Object.keys(firstRow);
  
  const nameMapping = findColumn(columns, ['First Name', 'FirstName', 'Name']);
  const lastNameMapping = findColumn(columns, ['Last Name', 'LastName']);
  const companyMapping = findColumn(columns, ['Company', 'Company Name', 'Organization']);
  const positionMapping = findColumn(columns, ['Position', 'Job Title', 'Title']);
  const urlMapping = findColumn(columns, ['URL', 'Profile URL', 'Public Profile URL', 'LinkedIn URL']);
  const dateMapping = findColumn(columns, ['Connected On', 'Connected On Date', 'Connection Date', 'Date']);

  const connections: Connection[] = [];

  for (const row of rows) {
    let fullName = '';

    // Try to construct full name
    if (nameMapping && lastNameMapping) {
      const firstName = String(row[nameMapping] || '').trim();
      const lastName = String(row[lastNameMapping] || '').trim();
      fullName = `${firstName} ${lastName}`.trim();
    } else if (nameMapping) {
      fullName = String(row[nameMapping] || '').trim();
    }

    // Skip rows with no name
    if (!fullName) {
      continue;
    }

    const company = companyMapping ? String(row[companyMapping] || '').trim() : undefined;
    const position = positionMapping ? String(row[positionMapping] || '').trim() : undefined;
    const profileUrl = urlMapping ? String(row[urlMapping] || '').trim() : undefined;
    
    let connectedOn: Date | null = null;
    if (dateMapping && row[dateMapping]) {
      connectedOn = parseDate(row[dateMapping]);
    }

    connections.push({
      fullName,
      company: company || undefined,
      position: position || undefined,
      profileUrl: profileUrl || undefined,
      connectedOn: connectedOn || undefined
    });
  }

  if (connections.length === 0) {
    throw new Error('No valid connections found. Make sure your file has a name column.');
  }

  return connections;
}

function findColumn(columns: string[], possibleNames: string[]): string | null {
  for (const possible of possibleNames) {
    const found = columns.find(col => 
      col.toLowerCase().replace(/[^a-z0-9]/g, '') === 
      possible.toLowerCase().replace(/[^a-z0-9]/g, '')
    );
    if (found) return found;
  }
  return null;
}

function parseDate(value: any): Date | null {
  if (value instanceof Date) {
    return value;
  }
  
  if (typeof value === 'string') {
    const parsed = new Date(value);
    if (!isNaN(parsed.getTime())) {
      return parsed;
    }
  }
  
  if (typeof value === 'number') {
    // Excel date format
    const excelEpoch = new Date(1899, 11, 30);
    const date = new Date(excelEpoch.getTime() + value * 86400000);
    if (!isNaN(date.getTime())) {
      return date;
    }
  }
  
  return null;
}
