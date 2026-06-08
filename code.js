/////////////////////1.map❤///////////////////////////// 💯

//  const nums = [1, 2, 3];

// const doubled = nums.map(nums => nums * 2);

// console.log(doubled);

////////////////////2.filter❤///////////////////////////💯

// const nums = [1, 2, 3, 4, 5, 6, 8];

// const even = nums.filter(num => num % 2 === 0);

// console.log(even);   


///////////////////3.reduce❤/////////////////////////////💯

// const nums = [1, 2, 3];

// const sum = nums.reduce((acc, curr) => acc + curr, 0);

// console.log(sum);

///////////////////4.call❤///////////////////////////////💯

// const A = {
//     name: "Rana"
// };

// function n() {
//     console.log( this.name);
// }

// n.call(A);

///////////////////5.bind❤///////////////////////////////💯

// const person = {
//     name: "Rana"
// };

// function greet() {
//     console.log("Hello " + this.name);
// }

// const boundGreet = greet.bind(person);

// boundGreet();

///////////////////6.Apply❤///////////////////////////////💯

// const person = {
//     name: "Rana"
// };

// function greet(city, country) {
//     console.log(`${this.name} from ${city}, ${country}`);
// }

// greet.apply(person, ["Kannur", "India"]);


/////////////////// 7.spread operator❤////////////////////////////💯

// const arr1 = [1, 2, 3];
// const arr2 = [...arr1];

// console.log(arr2);

////////////// 8.rest op collect values❤////////////////////💯

// function sum(...numbers) {
//     return numbers.reduce((total, num) => total + num, 0);
// }

// console.log(sum(1, 2, 3));
// console.log(sum(10, 20, 30, 40));

// function sum (...numbers) {
//     return numbers.reduce((total,num) => total + num, 0);
// }
// console.log(sum(1,2,33,4,5,5,6,6,7,9))

// function sum (...numbers){
//     return numbers.reduce((total,num) => total + num ,0);
// }
// console.log(sum(1,2,3,3,4,56,6,5,4,423,2,2,2));

/////////////////// 9.for each❤///////////////////////////////💯

// const fruits = ["Apple", "Banana", "Mango"];

// fruits.forEach((fruit) => {
//     console.log(fruit);
// });


///////////////////  10.currying❤   ///////////////////////////////////💯
// 👉 Converting a function with multiple arguments into a series of functions that take one argument at a time.

// function num(a, b,c) {
//     return a + b - c;
// }

// console.log(num(2, 3 , 4));


///////////// 11.generator function❤ ///////////////////////////////💯
// A generator function is defined using function* and uses yield to pause execution. Calling .next() resumes execution until the next yield statement. It returns an object with value and done properties, allowing values to be generated one at a time instead of all at once.ippo eytheet pinna eppalelu .next() vech vilikam

// function* greet() {
//     yield "Hello";
//     yield "World";

// }

// const gen = greet();
// console.log(gen.next());
// console.log(gen.next());
// console.log(gen.next());

/////////////////// 12.reverse array❤ //////////////////////////💯

// const arr = [1, 2, 3, 4, 5];

// arr.reverse();

// console.log(arr);

///////// 13.reverse string❤ ///////////////////////////////💯

// const str = "hello";

// const reversed = str.split("").reverse().join("");

// console.log(reversed);

///////////////// 14.reverse number❤ ///////////////////////////////💯

// const num = 12345;

// const reversed = Number(
//   num.toString().split("").reverse().join("")
// );

// console.log(reversed);

/////////// 15.reverse using loop❤ ///////////////////////////////💯

// const str = "hello";
// let reversed = "";

// for (let i = str.length - 1; i >= 0; i--) {
//   reversed += str[i];
// }

// console.log(reversed);


///////// 16.reverse array without reverse function❤ /////////////💯

// const arr = [1, 2, 3, 4];
// const result = [];

// for (let i = arr.length - 1; i >= 0; i--) {
//   result.push(arr[i]);
// }

// console.log(result);


/////////////////// 17.memoization❤ ///////////////////////////////

// function memoized() {
//   let cache = {};

//   return function(n) {
//     if (cache[n]) return cache[n];

//     cache[n] = n * 2;
//     return cache[n];
//   };
// }
// console.log(5);
// console.log(5);


///////////////////18.promise❤///////////////////////////////
// .then() handles the resolved value using callbacks.

// const promise = new Promise((resolve, reject) => {
//   resolve("Success");
// });

// promise
//   .then(data => console.log(data))
//   .catch(err => console.log(err));
  
  
///////////////19.setTimeout promise❤////////////////////////

// const promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("Task completed!");
//     }, 2000);
// });

// promise
//     .then(result => console.log(result))
//     .catch(error => console.log(error));

    /////////////// 20.for loop❤////////////////////////////////

    // for (let i = 5; i >= 2; i--) {
//   console.log(i);
// }

/////////////// 21.while loop❤////////////////////////////////

// let i = 2;

// while (i<=5){
//   console.log(i);
//   i++
// }
////////22. do while loop❤//////////////////////////


// let i = 7;

// do {
//     console.log(i);
//     i++;
// } while (i <= 5);

////////////23.horizontal loop 1 2 3 4 5❤/////////////////////
// result = "";

// for (let i = 1; i <= 5; i++) {
//   result += i + " ";
// }
// console.log(result);


///////////////////////24.array for each❤/////////////////////

// nums=[1, 2, 3, 4, 5, 6];
// nums.forEach(num => {
//     console.log(num);
// });

////////////25.triangle loop❤/////////////////////////

// for (let i = 1; i <= 8; i++) {
//     let row = "";

//     for (let j = 1; j <= i; j++) {
//         row += j + "";
//     }

//     console.log(row);
// }

//////////////26.square pattern loop❤///////////////////

// for (let i = 1; i <= 5; i++){
//   let row = "";

//   for(let j = 1; j <= 5; j++){
//     row += j + " ";
//   }
// console.log(row)

// }
//////////27.decending triangle❤///////////////

// for (let i = 1; i <= 5; i++) {
//     let row = "";

//     for (let j = 5; j >= i; j--) {
//         row += j + " ";
//     }

//     console.log(row);
// }
///////////////////❤///////////////////////////////
// import { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <h1>{count}</h1>

//       <button onClick={() => setCount(count + 1)}>
//         Increment
//       </button>

//       <button onClick={() => setCount(count > 0 ? count - 1 : 0)}>
//         Decrement
//       </button>
//     </div>
//   );
// }

// export default App;
///////////////////❤///////////////////////////////
// import { use, useState } from 'react';

// function App() {
//     const [open, setOpen] = useState();

//     const boxStyle = {
//         width: '900px',
//         margin: '10px auto',
//         border: '1px solid white',
//         padding: '105px',
//     };

//     return (
//         <div>
//             <div style={boxStyle}>
//                 <div
//                     onClick={() => setOpen(open === 1 ? null : 1)}
//                     style={{
//                         display: 'flex',
//                         justifyContent: 'space-between',
//                         cursor: 'pointer',
//                     }}>
//                     <div>Section 1</div>
//                     <span>{open === 1 ? '<' : '>'}</span>
//                 </div>

//                 {open === 1 && (
//                     <p>
//                        1
//                     </p>
//                 )}
//             </div>  
///////////////////❤///////////////////////////////
///////////////////❤///////////////////////////////
///////////////////❤///////////////////////////////
///////////////////❤///////////////////////////////











































































