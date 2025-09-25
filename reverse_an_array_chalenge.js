const prompt = require('prompt-sync')({ sigint: true });

let arr = [];

let count =0;
while(count<5){
    arr.unshift(prompt(`Entre the ${count} number : `));
    count++;
}

console.log(`Reversed Array : ${arr}`);




