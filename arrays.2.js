
// Task 1: Initialize the Array
let greetingsArray = new Array(7).fill("Hello");
console.log(greetingsArray); 
// Output: ["Hello", "Hello", "Hello", "Hello", "Hello", "Hello", "Hello"]

// Task 2: Update the Array (change first 3 slots to "Hi")
greetingsArray.fill("Hi", 0, 3); // start at index 0, end before index 3
console.log(greetingsArray); 
// Output: ["Hi", "Hi", "Hi", "Hello", "Hello", "Hello", "Hello"]

// Task 3: Populate the Array with a for Loop
let numbersArray = new Array(5);
for (let i = 0; i < numbersArray.length; i++) {
  numbersArray[i] = i * 10;
}
console.log(numbersArray); 
// Output: [0, 10, 20, 30, 40]
