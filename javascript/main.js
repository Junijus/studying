let name = "Bob";
let age = 25;
let isStudent = false;
console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);
let score;
console.log(typeof score);

const person = {
  name: "John",
  age: 30,
  city: "New York",
};
console.log(person);

let a = 1;
let b = 1;
let c = 1;
let d = 1;
let z = ((a + b) * c) / d;
console.log(z);

function getHelloMessage(name){
  console.log(`Name = ${name}`);
}
debugger
getHelloMessage("Bob");

function getHelloMessage(name){
  return "John";
}

let hello = getHelloMessage("Bob");
console.log(hello)

const arr = [1, 2, 3, "123", true];
const arr2 = [5, 6, 7];
arr.push(0)
arr3 = [...arr, 4, ...arr2];
console.log(arr.length)
console.log(arr[0])
console.log(arr3)

const array = [1, 2, 3, 4, 5]
array.pop()
array.push(6, 7)
console.log(array)

const arrwords = ['JavaScript', 'is', 'awesome']
arrwords.shift()
arrwords.unshift('ok', 'no')
console.log(arrwords)