/*const numbers = [2, 5, 7, 9, 4, 9, 23, 9, 80];

const doubled = numbers.map((item, index, arr) => {
  return item * 2;
});

console.log(doubled);

let words = ["apple", "orange", "banana", "guava"];

const upperCaseWords = words.map(function (item) {
  return item.toUpperCase();
});*/

/*let scores = [30.6, 50.7, 40.8, 80.0, 75.7];
const passedStudents = scores.filter(function (a) {
  /* if (a >= 40) {
    console.log(a);
  }*/
//   return a < 40;
// });

// console.log(passedStudents);

//let names = ["Nirdesh", "Maria", "Anya", "Mahi", "Samragya", "Aarnav", "Diya"];
// let wordsHavingMoreThan5Letters = names.filter((word) => {
//   return word.length >= 5;// });

// console.log(wordsHavingMoreThan5Letters);*/

// /const numbers = [2, 5, 7, 9, 4, 9, 23, 9, 80];

// const sum = numbers.reduce(function (val, item) {
//   return val * item;
// }, 1);

// console.log(sum);

// const totalAgeOfUsers = users.reduce((currentAge, val) => {
//   return currentAge + val.age;
// }, 0);

// console.log(totalAgeOfUsers);*/

// let names = ["Nirdesh", "Maria", "Anya", "Mahi", "Samragya", "Aarnav", "Diya"];

// names.forEach((item, index) => {
//   console.log(item, index);
// });

//console.log(arrayOfNames);

const users = [
  { age: 24, name: "Jack" },
  { age: 45, name: "Jill" },
  { age: 78, name: "Ozone" },
  { age: 10, name: "John" },
  { age: 17, name: "Jane" },
];

const adults = users
  .filter((item) => {
    return item.age >= 18;
  })
  .map((a) => {
    return a.name;
  });

console.log(adults);

const todos = [
  { task: "Build a website", status: false },
  { task: "Buy grocery", status: true },
  { task: "Study for exam", status: false },
];

const pendingTasks = todos
  .filter((pend) => {
    return pend.status === false;
  })
  .map((a) => {
    return a.task;
  });

console.log(pendingTasks);
