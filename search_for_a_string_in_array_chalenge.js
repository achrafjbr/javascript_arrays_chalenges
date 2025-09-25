const prompt = require('prompt-sync')({ sigint: true });

let count =1;
let arr = [];
while(count<=3){
    arr.push(prompt(`Insert the word number ${count} : `));
    count++;
}

let key = prompt(`Write the word to find it : `);
for (let i = 0; i < arr.length; i++) {
    if(key == arr[i]){
        console.log(`The word in ${i} position`);
    }
}

