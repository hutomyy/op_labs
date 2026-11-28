'use strict';

const difference = (array1, array2) => {
    const result = [];
    for(const item of array1) {
        if (!array2.includes(item)) {
            result.push(item)
        }
    }
    return result;
}
const array1 = [9, 3, 5, -7, 5];
const array2 = [5, 15];

console.log(difference(array1, array2));