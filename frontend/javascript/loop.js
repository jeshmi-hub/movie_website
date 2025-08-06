/*let arr = [1, 3, 6, 7, 8, 2, 7];

const newArr = arr.map(function (item, index, array) {
  return item * 2;
});

console.log(newArr);

const arr1 = ["hi", "hello", "bye", "nevermind", "whatever", "something"];
const upperCaseArray = arr1.map((item) => {
  return item.toUpperCase();
});
console.log(upperCaseArray);*/

/*let scores = [70.3, 30.4, 60, 40, 29, 38, 67, 90, 12];
let newScoreArray = scores.filter((item, index, array) => {
  return item < 40;
});
console.log(newScoreArray);

const arr1 = ["hi", "hello", "bye", "nevermind", "whatever", "something"];
const wordsWithMorethan5letters = arr1.filter(function (item, index, array) {
  return item.length > 5;
});

console.log(wordsWithMorethan5letters);*/

/*const nums = [1, 43, 67, 87, 95, 7, 34, 832, 567];

const total = nums.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 0);

console.log(total);

const users = [
  { name: "Jack", age: 23 },
  { name: "Jenny", age: 20 },
  { name: "Jeshmi", age: 80 },
  { name: "Jill", age: 100 },
];

const totalAge = users.reduce(function (total, userAge) {
  return userAge.age + total;
}, 0); // this 0 is the inital value of the total
console.log(totalAge);*/

/*const names = ["Jack", "Jill", "Ketan", "Jenny", "Vandana"];

names.forEach((name, index) => {
  console.log(index, name);
});*/

/*const users = [
  { name: "Jack", age: 13 },
  { name: "Jill", age: 19 },
  { name: "Ozone", age: 25 },
  { name: "Ketan", age: 29 },
  { name: "Jenny", age: 16 },
  { name: "LP", age: 11 },
];

const filterAge = users
  .filter((user) => {
    return user.age > 18;
  })
  .map((user) => {
    return user.name;
  });

console.log(filterAge);*/

async function getData() {
  try {
    const response = await fetch("https://dummyjson.com/todos");
    const data = await response.json();
    const todos = data;
    console.log(data.todos);

    const pendingTasks = todos
      .filter((todo) => todo.completed === false) // filter for not completed
      .map((todo) => todo.todo); // map to get just the task text

    console.log(pendingTasks); // Output: [ 'Do something nice', 'Solve a Rubik\'s cube', ... ]
  } catch (error) {
    console.error("Error fetching todos:", error);
  }
}

getData();
