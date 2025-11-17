import * as helper from '../../aocHelper.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const file = path.join(__dirname, 'input.txt');
const rawInput = helper.readInputAsString(file);

const sumMultiplications = (instructions) => {
    const matches = [...instructions.matchAll(/Mul\((\d+),(\d+)\)/gi)];
    return matches.map(m => m[1] * m[2]).reduce((total, product) => total + product, 0);
}

const sum = sumMultiplications(rawInput)
console.log(sum)

const extractConditionalStatements = (instructions) => {
  instructions = instructions.replace(/don['’]t\(\)[\s\S]*?(?=do\(\)|$)/gi, '');
  return instructions;
};

extractConditionalStatements(rawInput)
console.log(sumMultiplications(extractConditionalStatements(rawInput)))