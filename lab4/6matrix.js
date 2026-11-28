'use strict';

const matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];

const max = (a,b) => (a > b) ? a : b;
const maxAtRows = matrix.map((row) => row.reduce(max));
const result = maxAtRows.reduce(max);

console.log(result);