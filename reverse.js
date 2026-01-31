// there are multiple way to reverse an array


// 01 is using the "reverse" method
const numbers = [1,2 ,3,4,6,8];
console.log(numbers);

numbers.reverse();
console.log(numbers);

const reversed = numbers.reverse();
console.log(reversed);


// 02 is using "unshift" method in a "for of" loop
const revNum = [];
for (const num of numbers) {
    console.log(num)
    revNum.unshift(num);
}
console.log(revNum);


// 03 is using "unshift" in for loop
let reversedNum = [];
for (let i = 0; i < numbers.length; i++){
    const num = numbers[i];
    // console.log(num);
    reversedNum.unshift(num);
}
console.log(reversedNum);

// 04 is reverse side loop
let rev_Num= []
for (let i = numbers.length - 1; i >= 0; i--){
    num = numbers[i]
    console.log(numbers[i]);
    rev_Num.push(num);
}
console.log(rev_Num)