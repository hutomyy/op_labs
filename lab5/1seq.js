'use strict'

const array = (...args) => (input) =>
  typeof input === 'number'
    ? args.reduceRight((currently, step) => step(currently), input)
    : array(...args, input);

console.log(array(n => n + 2)(n => n * 2)(9)); // 11
console.log(array(n => n * 8)(n => n + 7)(3)); // 20
console.log(
  array(n => n + 2)
     (n => n * 5)
     (n => n / 4)
     (n => n - 8)(20)
); 