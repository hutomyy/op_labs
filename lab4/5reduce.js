'use strict';

const sum = (...args) => args.reduce((acc, item) => acc + item, 0);

console.log(sum(10, 12, 10))