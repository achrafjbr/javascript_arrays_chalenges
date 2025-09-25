const prompt = require('prompt-sync')({ sigint: true });

let vowelsArray = ['a', 'e',' i', 'o', 'u',' y'];

let vowelsCount =0;

let key = prompt(`Please entre a Word o phrase to find how many vowels includes : `);

for (let i = 0; i < key.length; i++) {
    if(vowelsArray.includes(key[i]))
        vowelsCount+=1;
}
console.log(`Number of vowels is ${vowelsCount} `);


