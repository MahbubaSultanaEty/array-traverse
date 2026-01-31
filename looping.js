/*
1 for loop
2. while loop
3. do while loop
4. for of --> array loop 
5. for in --> onject loop
*/

const friends = ["Rahim", "Karim", "Fahim", "Shahin"];
for (const friend of friends) {
    console.log(friend);
}

for (let i = 0; i < friends.length; i++){
    console.log(i);
    console.log(friends[i]);
}

const numbers = [45, 34, 567, 678, 345, 987];
for (let i = 0; i < numbers.length; i++){
    console.log(numbers[i]);
}

// while loop
let i = 0;
while (i < numbers.length) {
    console.log(numbers[i]);
    i++;
}