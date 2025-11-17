import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Get the absolute path to 'input.txt' in the same directory as the calling file.
 * Usage: const input = readInput(import.meta.url);
 */
export function readInput(importMetaUrl: string): string {
  const callerFile = fileURLToPath(importMetaUrl);
  const callerDir = path.dirname(callerFile);
  return path.join(callerDir, 'input.txt');
}

export function readInputAsLines(filePath: string): string[][] {
  const p = path.isAbsolute(filePath) ? filePath : path.join(__dirname, filePath);
  const text = fs.readFileSync(p, 'utf8');
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(l => l !== '');
  return lines.map(l => l.split(/\s+/));
}

export function readInputAsString(filePath: string): string {
  const p = path.isAbsolute(filePath) ? filePath : path.join(__dirname, filePath);
  const text = fs.readFileSync(p, 'utf8');
  return text
}

export function parseInputInts(listOfChars: string[][]): number[][] {
  return listOfChars.map(row => row.map(level => parseInt(level)))
}

export function getAllDiagonals(matrix: string[][]): { upRight: string[], downRight: string[] } {
  const rows = matrix.length;
  const cols = matrix[0].length;

  const mainDiagonalsMap = new Map<number, string[]>(); // r - c
  const antiDiagonalsMap = new Map<number, string[]>(); // r + c

  // A diagonal is a set of points that satisfy a linear relation between r and c.
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const upKey = r + c;
      const downKey = r - c;

      // (top-left -> bottom-right) 
      if (!mainDiagonalsMap.has(downKey)) mainDiagonalsMap.set(downKey, []);
      mainDiagonalsMap.get(downKey)!.push(matrix[r][c]);

      // (bottom-left-> top-right)
      if (!antiDiagonalsMap.has(upKey)) antiDiagonalsMap.set(upKey, []);
      antiDiagonalsMap.get(upKey)!.unshift(matrix[r][c]);
    }
  }

  const upRight = [...antiDiagonalsMap.keys()]
    .sort((a, b) => a - b)
    .map(k => antiDiagonalsMap.get(k)!.join(''));

  const downRight = [...mainDiagonalsMap.keys()]
    .sort((a, b) => a - b)
    .map(k => mainDiagonalsMap.get(k)!.join('')); 

  return { upRight, downRight };
}

export function transposeStringsMatrix(matrix: string[]): string[] {
  if (matrix.length === 0) return [];

  const cols = matrix[0].length;

  const transposed = Array.from({ length: cols }, (_, c) =>
    matrix.map(row => row[c]).join('')
  );

  return transposed;
}
