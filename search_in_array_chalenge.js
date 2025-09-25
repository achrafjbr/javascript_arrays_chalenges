const prompt = require('prompt-sync')({ sigint: true });

let count =1;
let arr = [];
while(count<=8){
    arr.push(prompt(`Entre the ${count} number : `));
    count++;
}

let key = +prompt(`Write the number to find it : `);
for (let i = 0; i < arr.length; i++) {
    if(key == arr[i]){
        console.log(`The number pisition is ${i}`);
    }
}

