const prompt = require('prompt-sync')({ sigint: true });


let arr = [];
let sum=0;
let average=0;
let count =0;
while(count<5){
   sum+= arr.push(+prompt(`Entre the ${count} number : `));
    count++;
}
average = sum/count;
console.log(`Sum of the Array : ${sum}`);
console.log(`Average of the Array : ${average}`);