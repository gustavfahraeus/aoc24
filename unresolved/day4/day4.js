import * as helper from '../../aocHelper.ts';

const partOne = () => {
  const file = helper.readInput(import.meta.url);
  const rawInput = helper.readInputAsLines(file).map(x => x[0]);
  
  const { upRight, downRight } = helper.getAllDiagonals(rawInput);
  
  const upRightReverse = upRight.map(s => [...s].reverse().join(''));
  const downRightReverse = downRight.map(s => [...s].reverse().join(''));
  const horizontal = rawInput;
  const horizontalReverse = rawInput.map(x => [...x].reverse().join(''));
  const vertical = helper.transposeStringsMatrix(horizontal);
  const verticalReverse = vertical.map(x => [...x].reverse().join(''));
  
  function countOccurrences(arr, word) {
    const regex = new RegExp(word, "g");
    let count = 0;
    for (const line of arr) {
      const matches = line.match(regex);
      if (matches) count += matches.length;
    }
    return count;
  }
  
  const word = "XMAS";
  
  const totalXmas =
    countOccurrences(upRight, word) +
    countOccurrences(downRight, word) +
    countOccurrences(upRightReverse, word) +
    countOccurrences(downRightReverse, word) +
    countOccurrences(horizontal, word) +
    countOccurrences(horizontalReverse, word) +
    countOccurrences(vertical, word) +
    countOccurrences(verticalReverse, word);
  
  console.log("Total XMAS occurrences:", totalXmas == 2397);
}

partOne()