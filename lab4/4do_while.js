'use strict'; 

const sum = (...args) => {
    let result = 0;
    let i = 0;

    do {
        result += args[i];
        i++;
    }   while (i < args.length);
    return result;
}

console.log(sum(10,23,1));