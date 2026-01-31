// 2 types of sort
// 01 is ascending
// 02 is descending
const persons = ["amena", "sokina", "jorina", "manina"];
const sortedPersons = persons.sort();
console.log(sortedPersons);

// not work properly in this when the array has any "upperCase" letter
const persons2 = ["amena", "Sokina", "jorina", "manina"];
const sortedPersons2 = persons2.sort();
console.log(sortedPersons2);



const numbers = [2, 3, 6, 7, 8];
const numbersAsc = numbers.sort();
console.log(numbersAsc)

// not working properly when its a 'two-digit' number
const numbers2 = [2, 3, 26, 7, 18];
const numbersAsc2 = numbers2.sort();
console.log(numbersAsc2);

// we will learn to solve this problem later on using the below method
const numBer = [4, 67, 45, 8, 7, 19];

//  [const num_asc = numBer.sort(function (a, b) { return a - b });] this changes the original array and gives the same output for Ascending and Descending, so you have to put "..." before array name

const num_asc = [...numBer].sort(function (a, b) { return a - b });
const num_dsc = [...numBer].sort(function (a, b) { return b - a });

console.log(num_asc);
console.log(num_dsc);