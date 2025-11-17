import { readInputAsLines, parseInputInts } from '../../aocHelper.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const file = path.join(__dirname, 'input.txt');
const rawInputRows = readInputAsLines(file);
const rows = parseInputInts(rawInputRows);

const lowerLimit = 1;
const upperLimit = 3;

function isValid(intList) {
  if (intList.length < 2) 
    return false;

  let dir = 0;
  for (let i = 0; i < intList.length - 1; i++) {
    const diff = intList[i] - intList[i + 1];
    const absVal = Math.abs(diff);

    if (absVal < lowerLimit || absVal > upperLimit) 
      return false;
   
    // Are we just starting?
    if (dir === 0) {
      if (diff > 0) dir = 1;
      else if (diff < 0) dir = -1;
      else return false;
    }

    if (dir * diff < 0) 
      return false; // direction flipped
  }

  return true;
}

let score = 0;
for (const row of rows) {
  
  if (isValid(row)) {
    score += 1;
    continue;
  }

  let dampened = false;
  for (let removeIdx = 0; removeIdx < row.length; removeIdx++) {
    const candidate = row.slice(0, removeIdx).concat(row.slice(removeIdx + 1));
    if (isValid(candidate)) {
      dampened = true;
      break;
    }
  }

  if (dampened) 
    score += 1;
}

console.log(score);