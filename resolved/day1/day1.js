import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const content = fs.readFileSync(path.join(__dirname, 'day1-input.txt'), 'utf8');

const leftList = [];
const rightList = [];

content
  .split(/\r?\n/)
  .map(line => line.trim())
  .filter(line => line)
  .forEach(line => {
    const [left, right] = line.split(/\s+/).map(num => parseInt(num));
    leftList.push(left);
    rightList.push(right);
  });

leftList.sort((a, b) => a - b);
rightList.sort((a, b) => a - b);

const differences = leftList.map((left, i) => Math.abs(left - rightList[i]));
const totalDifference = differences.reduce((sum, diff) => sum + diff, 0);

const part1Resolved = totalDifference == 3574690 ? "✔" : "X";
console.log(`Part 1 ${part1Resolved}`);

const dict = {};

leftList.forEach(elementOne => {
    rightList.forEach(elementTwo => {
        if (elementOne == elementTwo)
        {
            if (dict[elementOne])
            {
                dict[elementOne]  += 1
            }
            else {
                dict[elementOne] = 1
            }
        }
    });
});

let sum = 0;

Object.entries(dict).forEach(([key, value]) => {
  sum += value * parseInt(key); 
});

const part2Resolved = sum == 22565391 ? "✔" : "X";
console.log(`Part 2 ${part2Resolved}`);