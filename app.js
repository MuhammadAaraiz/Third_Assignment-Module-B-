// Question no 1 :
// Global Scope :

// A : ( using var )
// var age = 20
// function show_age() {
//     console.log(age)
// }
// show_age()
// Yes variables declared from var can be accessible globally outside of any function or block

// B : ( using let )
// let age = 20
// function show_age() {
//     console.log(age)
// }
// show_age()
// Yes variables declared from let can be accessible globally outside of any function or block

// C : ( using const )
// const age = 20
// function show_age() {
//     console.log(age)
// }
// show_age()
// Yes variables declared from const can be accessible globally outside of any function or block


// Question no 2 :
// Function Scope :

// A : ( using var )
// function show_age() {
//     var age = 20
// }
// console.log(age)
// No variables declared from var cannot be used globally if declared inside a function ( ReferenceError )

// B : ( using let )
// function show_age() {
//     let age = 20
// }
// console.log(age)
// No variables declared from let cannot be used globally if declared inside a function ( ReferenceError )

// C : ( using const )
// function show_age() {
//     const age = 20
// }
// console.log(age)
// No variables declared from const cannot be used globally if declared inside a function ( ReferenceError )


// Question no 3 :
// Block Scope :

// A : ( using var )
// if (10 > 5) {
//     var age = 20
// }
// console.log(age);
// The variables declared from var inside an if statement can be used globally outside the block

// B : ( using let )
// if (10 > 5) {
//     let age = 20
// }
// console.log(age);
// The variables declared from let inside an if statement cannot be used globally outside the block (ReferenceError)

// C : ( using const )
// if (10 > 5) {
//     const age = 20
// }
// console.log(age);
// The variables declared from const inside an if statement cannot be used globally outside the block (ReferenceError)


// Question no 4 :
// Hoisting

// A : ( using var )
// console.log(age);
// var age = 20
// The output is Undefined

// B : ( using let )
// console.log(age)
// let age = 20
// The output is ReferenceError

// C : ( using const )
// console.log(age)
// const age = 20
// The output is ReferenceError


// Question no 5 :
// Re-declaration :

// A : ( using var )
// var age = 20
// var age = 10
// console.log(age);
// It redeclares the variable and show the value of new variable in output

// B : ( using let )
// let age = 20
// let age = 10
// console.log(age);
// It gives an error ( SyntaxError :) that age is already declared


// C : ( using const )
// const age = 20
// const age = 10
// console.log(age);
// It gives an error ( SyntaxError :) that age is already declared


// Question no 6 :
// Re-assignment:

// A : ( using var )
// var age = 10
// age = 20
// console.log(age);
// It allows re-assignment

// B : ( using let )
// let age = 10
// age = 20
// console.log(age);
// It allows re-assignment

// C : ( using const )
// const age=10
// age=20
// console.log(age);
// Cannot assign a value to a variable declared with const, it gives a ( TypeError )



// Question non 7 :
// Temporal Dead Zone (TDZ):

// A : ( using let )
// if (true) {
//     console.log(age);
//     let age = 20
// }
// It gives ( ReferenceError ) : Cannot access 'age' before initialization

// B : ( using const )
// if (true) {
//     console.log(age);
//     const age = 20
// }
// It gives ( ReferenceError ) : Cannot access 'age' before initialization
// let and const are hoisted but not initialized so accessing them before declaration gives ReferenceError


// Question no 8 :
// When to use var, let, and const:

// A : ( using var )
// function showMessage() {
//     if (true) {
//         var message = "Hello World";
//     }
//     // var can still be used outside the block
//     console.log(message);
// }
// showMessage();

// B : ( using let )
// let score = 0;
// score = score + 10;
// score = score + 5;

// console.log(score);
// let is block-scoped and can be changed later

// C : ( using const )
// const PI = 3.14159;
// console.log(PI);

// const is also block-scoped, but its value cannot be reassigned


// Question no 9 :
// String Interpolation:
// let first_name = "Muhammad"
// let last_name = "Aaraiz"

// let full_name = `${first_name} ${last_name}`
// console.log(full_name);


// Question no 10 :
// Multi-line Strings:
// let address = `
// House No 123,
// Street 10,
// North Nazimabad,
// Karachi, Pakistan
// `;
// console.log(address);


// Question no 11 :
// Simple Expressions:
// let num1 = 10
// let num2 = 20

// let sum = `The sum of ${num1} and ${num2} is ${num1 + num2}`
// console.log(sum);


// Question no 12 :
// Function Calls:
// function multiply(num1, num2) {
//     return num1 * num2;
// }
// let result = `The product of 5 and 4 is ${multiply(5, 4)}`;
// console.log(result);


// Question no 12 :
// Creating a Tagged Template:

// function myTag(strings) {
//     console.log(strings[0]);
// }
// myTag`Hello, welcome to JavaScript!`;



// Question no 13 :
// Formatting :

// function upperCaseTag(strings) {
//     return strings[0].toUpperCase();
// }

// let result = upperCaseTag`hello world`;
// console.log(result);



// Question no 14 :
// Conditional Logic :
// let currentHour = new Date().getHours();

// let message = `Good ${currentHour < 12 ? "Morning" : "Afternoon"}!`;

// console.log(message);


// Question no 15 :
// Loops within Template Literals :

// let shoppingList = ["Milk", "Bread", "Eggs", "Butter"];
// let htmlList =
//     `<ul>
//     <li>${shoppingList[0]}</li>
//     <li>${shoppingList[1]}</li>
//     <li>${shoppingList[2]}</li>
//     <li>${shoppingList[3]}</li>
//     </ul>`;
// console.log(htmlList);



// Question no 16 :
// Escaping Backticks :
// let text = `This is a backtick character: \``;

// console.log(text);


// Question no 17 :
// Nested Template Literals :
// let table = `<table border="1">
//     <tr>
//         <td>${`Row 1, Cell 1`}</td>
//         <td>${`Row 1, Cell 2`}</td>
//     </tr>
//     <tr>
//         <td>${`Row 2, Cell 1`}</td>
//         <td>${`Row 2, Cell 2`}</td>
//     </tr>
// </table>`;

// console.log(table);


// Question no 18 :
// Simple Condition :
// let age = 20;
// let canVote = age >= 18 ? "Yes" : "No";

// console.log(canVote);


// Question no 19 :
// Even or Odd:
// let number = 7;

// let evenOrOdd = number % 2 === 0 ? "Even" : "Odd";

// console.log(evenOrOdd);


// Question no 20 :
// Grade Evaluation :
// let score = 85;
// let grade = score >= 90 ? "A" :
//             score >= 80 ? "B" :
//             score >= 70 ? "C" :
//             score >= 60 ? "D" :
//             "F";

// console.log(grade);


// Question no 21 :
// Login Status :
// let isLoggedIn = true

// let statusMessage = isLoggedIn ? "Welcome back!" : "Please log in"

// console.log(statusMessage);


// Question no 22 :
// Discount Eligibility :
// let isMember = true;
// let purchaseAmount = 150;

// let discount = (isMember && purchaseAmount > 100)
//     ? purchaseAmount * 0.10
//     : 0;
// console.log(discount);


// Question no 23 :
// Determine Max Value :
// function maxValue(a, b) {
//     return (a > b) ? a : b;
// }

// let result = maxValue(40, 20);

// console.log(result);


// Question no 24 :
// Greeting Message :
// function greet(name) {
//     return (name && name !== "")
//         ? `Hello, ${name}`
//         : "Hello, guest"
// }
// console.log(greet(""));



// Question no 25 :
// Mapping Values :
// let number = [1, 2, 3, 4, 5, 6, 7]

// let new_Array = number.map(num => (num % 2 === 0) ? num * 2 : num * 3)
// console.log(new_Array);



// Question no 26 :
// Filtering Values :
// let arr = ["cat", "apple", "bat", "orange", "sun"]

// let new_arr = arr.filter(arr => (arr.length > 3) ? true : false
// )

// console.log(new_arr);



// Question no 27 :
// Copying an Array :
// let originalArray = [1, 2, 3, 4];
// let copiedArray = [...originalArray];

// console.log("Original Array:", originalArray);
// console.log("Copied Array:", copiedArray);
// console.log(originalArray === copiedArray);



// Question no 28 :
// Merging Arrays :
// let arr1 = [1, 2, 3, 4, 5]
// let arr2 = [6, 7, 8, 9, 10]

// let merged_arr = [...arr1, ...arr2]

// console.log(merged_arr);



// Question no 29 :
// Adding Elements to an Array :
// let arr = [2, 3, 4, 5, 6]

// let new_arr = [1, ...arr, 7]
// console.log(new_arr);



// Question no 30 :
// Copying an Object :
// let original_obj = {
//     name: "Aaraiz",
//     age: 19,
//     city: "Karachi"
// }

// let copied_obj = { ...original_obj }

// console.log("Original Object:", original_obj);
// console.log("Copied Object:", copied_obj);

// console.log(original_obj === copied_obj);




// Question no 31 :
// Merging Objects :

// let object1 = {
//     name: "Ali",
//     age: 20,
//     city: "Karachi"
// };

// let object2 = {
//     age: 25,
//     city: "Lahore",
//     country: "Pakistan"
// };

// let mergedObject = {
//     ...object1,
//     ...object2
// };
// console.log(mergedObject);



// Question no 32 :
// Updating Object Properties :
// let user = {
//     name: "Aaraiz",
//     age: 20,
//     email: "oldemailexample.com"
// }

// let updated_user = {
//     ...user,
//     email: "newemailexample.com",
//     address: "Karachi, Pakistan"
// }

// console.log(updated_user);



// Question no 33 :
// Passing Array Elements as Arguments :

// function sum(a, b, c) {
//     return a + b + c
// }

// let numbers = [10, 20, 30]

// let result = sum(...numbers)
// console.log(result);



// Question no 34 :
// Combining Multiple Arrays :
// function combine_arrays(...arr) {
// return [].concat(...arr)
// }

// let arr1 = [1, 2]
// let arr2 = [3, 4]
// let arr3 = [5, 6]
// let arr4 = [7, 8]

// let result = combine_arrays(arr1, arr2, arr3, arr4)
// console.log(result);




// Question no 35 :
// Rest Parameter with Spread Operator :
// function multiply(num, ...numbers) {
//     return numbers.map(n => num * n)

// }
// let result = multiply(2, 3, 4, 5, 6)
// console.log(result);



// Question no 36 :
// Spread Operator with Nested Structures :
// let nested_arr = [[1, 2], [3, 4]]

// let copied_arr = [...nested_arr]

// copied_arr[0][0] = 5
// console.log("Original Array:", nested_arr);
// console.log("Copied Array:", copied_arr);
//  Original array also changes (because of shallow copy)



// Question no 37 :
// Sum Function :
// function sum(...numbers) {
//     return numbers.reduce((total, num) => total + num, 0);
// }
// console.log(sum(1, 2, 3));


// Question no 38 :
// Adding Elements to an Array :
// function average(...numbers) {
//     let sum = numbers.reduce((total, num) => total + num, 0)
//     return sum / numbers.length
// }
// console.log(average(20, 30, 40))



// Question no 39 :
// First and Rest :

// let arr = [20, 30, 40, 50, 60]

// let [first, ...rest] = arr

// console.log(first);
// console.log(rest);


// Question no 40 :
// Skip and Rest :
// let colors = ["Red", "Blue", "Orange", "White", "Black"]
// let [, , ...remainingColors] = colors

// console.log("Remaining Colors : ", remainingColors)


// Question no 41 :
// Basic Destructuring :
// let person = {
//     name: "Ali",
//     age: 20,
//     email: "xyz@gmail.com",
//     address: "house no 18, Karachi , Pakistan"
// }

// let { name, email, ...rest } = person
// console.log("Name:", name);
// console.log("Email:", email);
// console.log("Remaining Properties : ", rest);



// Question no 42 :
// Nested Destructuring :
// let student = {
//     id: 21,
//     name: "Aaraiz",
//     grades: ["A+", "A", "B"],
//     info: {
//         age: 20,
//         major: "Computer Science"
//     }
// }

// let { id,
//     name,
//     info: { major, ...rest }
// } = student

// console.log("ID : ", id);
// console.log("Name :", name);
// console.log("Major : ", major);
// console.log("Rest : ", rest);




// Question no 43 :
// Filter Even Numbers :
// function filternum(...numbers) {
//     let evennumbers = numbers.filter((num => num % 2 === 0)
//     )
//     return evennumbers
// }
// console.log(filternum(1, 2, 3, 4, 5, 6, 7));



// Question no 44 :
// Combine and Sort Arrays :
// function combineAndSort(...arrays) {
//     let combined = [].concat(...arrays)

//     return combined.sort((a, b) => a - b)
// }
// console.log(combineAndSort(1, 4, 3, 2, 6, 7, 8, 9, 5));



// Question no 45 :
// Basic Destructuring :
// let fruits = ["Apple", "Banana", "Cherry"]
// let [firstFruit, secondFruit, thirdFruit] = fruits

// console.log("First Fruit: ", firstFruit);
// console.log("Second Fruit:", secondFruit);
// console.log("Third Fruit: ", thirdFruit);



// Question no 46 :
// Skipping Elements :
// let colors = ["Red", "Green", "Blue", "Yellow"]

// let [primaryColor, , tertiaryColor] = colors

// console.log(primaryColor);
// console.log(tertiaryColor);





// Question no 47 :
// Rest Operator :
// let numbers = [1, 2, 3, 4, 5]
// let [firstNumber, ...remainingNumbers] = numbers

// console.log(firstNumber);
// console.log(remainingNumbers);



// Question no 48 :
// Basic Destructuring :

// let person = {
//     name: "Aaraiz",
//     age: 20,
//     city: "Karachi"
// }

// let { name, age, city } =person

// console.log(name);
// console.log(age);
// console.log(city);




// Question no 49 :
// Renaming Variables :
// let car = {
//     make: "Toyota",
//     model: "Corolla",
//     year: 2024
// }

// let { make: carMake, model: carModel, year: carYear } = car
// console.log(carMake);
// console.log(carModel);
// console.log(carYear);





// Question no 50 :
// Default Values :
// let settings = {
//     theme: "Dark",
// };

// let { theme, language = "English" } = settings;

// console.log(theme);
// console.log(language);



// Question no 51 :
// Array of Arrays :
// let arr = [[1, 2], [3, 4], [5, 6]]

// let [[a], [b], [c]] = arr

// console.log(a);
// console.log(b);
// console.log(c);




// Question no 52 :
// Object within an Object :
// let profile = {
//     username: "Aaraiz",
//     details: {
//         email: "abc@gmail.com",
//         address: "Karachi, Pakistan "
//     }
// }

// let { username, details: { email, address } } = profile

// console.log(username);
// console.log(email);
// console.log(address);




// Question no 53 :
// Mix of Arrays and Objects :

// let data = {
//     id: 108,
//     info: [
//         { name: "Alice" },
//         { age: 20 }
//     ]
// }

// let { id,
//     info: [
//         { name },
//         { age }
//     ]
// } = data

// console.log(id);
// console.log(name);
// console.log(age);





// Question no 54 :
// Array Parameters :
// function printCoordinates([x, y]) {
//     console.log("X:", x);
//     console.log("Y:", y);
// }

// printCoordinates([10, 20])
// printCoordinates([30, 40])




// Question no 55 :
// Object Parameters :
// function displayUser({ name, age }) {
//     console.log("Name:", name);
//     console.log("Age:", age);
// }

// displayUser({ name: "Aaraiz", age: 20 })


// Question no 56 :
// List Property Names :
// let book = {
//     title: "Harry Potter and the Sorcerer's Stone",
//     author: "J.K. Rowling",
//     year: 1997
// }

// let keys = Object.keys(book)
// console.log(keys);




// Question no 57 :
// Count Properties :
// let student = {
//     name: "Aaraiz",
//     age: 20,
//     grade: "A",
//     school: "abcsecondaryschool"
// }


// let keys = Object.keys(student)

// console.log(keys);





// Question no 58 :
// Iterate Over Keys :
// let product = {
//     name: "Iphone",
//     price: 50000,
//     category: "Electronics"
// };


// let keys = Object.keys(product)

// for (let key of keys) {
//     console.log(key + ": " + product[key]);
// }




// Question no 59 :
// List Property Values :
// let movie = {
//     title: "Inception",
//     director: "Christopher Nolan",
//     year: 2010,
//     genre: "Sci-Fi"
// };

// let values = Object.values(movie);

// console.log(values);



// Question no 60 :
// Sum Values :
// let scores = {
//     math: 40,
//     science: 45,
//     english: 40
// }

// let values = Object.values(scores)

// let sum = 0
// for (let i = 0; i < values.length; i++) {
//     sum += values[i]
// }

// console.log(sum);




// Qustion no 61 :
// Iterate Over Values :

// let user = {
//     username: "Aaraiz",
//     email: "abcgmail.com",
//     location: "Karachi"
// };


// let values= Object.values(user)

// for (let value of values) {
//     console.log(value)
// }





// Question no 63 :
// List Entries :
// let car = {
//     make: "Toyota",
//     model: "Corolla",
//     year: 2024
// };

// let entries = Object.entries(car);
// console.log(entries);



// Question no 64 :
// Convert Object to Array :
// let person = {
//     firstName: "Syed",
//     lastName: "Hasan",
//     age: 30
// }
// let entries = Object.entries(person)

// console.log(entries);




// Question no 65 :
// Iterate Over Entries :
// let settings = {
//     theme: "dark",
//     notification: true,
//     privacy: "high"
// }

// let entries = Object.entries(settings)

// for (let [key, value] of entries) {
//     console.log(key + ": " + value);
// }




// Question no 66 :
// Filter Keys :
// let inventory = {
//     apple: 20,
//     bananas: 30,
//     oranges: 5,
//     grapes: 8
// }

// let result = Object.keys(inventory).filter(key => inventory[key] > 10)
// console.log(result);





// Question no 67 :
// Transform Values :
// let temperatures = {
//     morning: 25,
//     evening: 30,
//     night: 20
// }

// // Object.entries is the method to convert an object into array
// let entries = Object.entries(temperatures)


// let fahrenheit_Entries = entries.map(([key, value]) => {
//     let fahrenheit = (value * 9 / 5) + 32

//     return [key, fahrenheit]
// })

// // Object.fromEntries is the  method to convert an array into object
// let fahrenheit_temp = Object.fromEntries(fahrenheit_Entries)

// console.log(fahrenheit_temp);





// Question no 68 :
// Key-Value Swap :

// let roles = {
//     admin: "Has full access",
//     editor: "Can edit content",
//     viewer: "Can only view content"
// };

// // Object.entries changes the abject into an array
// let roles_entries = Object.entries(roles)


// // map() loops through each array item and swaps the key and value positions
// let swapped_entries = roles_entries.map(([key, value]) => {
//     return [value, key]
// })

// // Object.fromentries convert the array back into an object
// let swapped_roles = Object.fromEntries(swapped_entries)
// console.log(swapped_roles);






// Question no 69 :
// Filter and Map :
// let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// function filter_and_map(arr, filter_function, map_function) {

//     // filter() removes elements based on condition
//     let filtered_arr = arr.filter(filter_function)

//     // map() changes every element
//     let mapped_arr = filtered_arr.map(map_function)

//     return mapped_arr
// }

// let result = filter_and_map(
//     // Original arr
//     numbers,
//     // Filter function (Keep only odd numbers)
//     (num) => num % 2 !== 0,
//     //  Map function (Square each number)
//     (num) => num * num
// )

// console.log(result);





// Question no 70 :
// Sort and Reduce :

// let words = ["date", "cherry", "banana", "apple"];
// console.log(`Original Array: ${words}`);

// function sort_and_reduce(arr, sort_function, reduce_function) {

//     // Step 1: sort array :
//     let sorted_arr = arr.sort(sort_function)

//     // Step 2: reduce into single string :
//     let reduced_res = sorted_arr.reduce(reduce_function)

//     return reduced_res
// }



// let result = sort_and_reduce(
//     words,
//     // Sort alphabetically :
//     (a, b) => a.localeCompare(b),

//     // Reduce function (join strings together)
//     (acc, curr) => `${acc},${curr}`

// )

// console.log(`Final Result: ${result}`);




// Question no 71 :
// Simple Callback :

// function printGreeting(message) {
//     console.log(message);
// }

// function greet(name, callback) {

//     let message =  " Hello " + name + "!"

//     callback(message)
// }
// greet("Aaraiz", printGreeting)





// Question no 72 :
// Asynchronous Callback :
// function fetchData(callback) {
//     setTimeout(() => {
//         let data = "User data loaded successfully!"

//         callback(data)
//     }, 4000);
// }


// function displayData(data) {
//     console.log(data);
// }
// fetchData(displayData)




// Question no 73 :
// Simple Arrow Function :

// const add = (a, b) => {
//     return a + b
// }

// console.log(add(3, 5));






// Question no 74 :
// Arrow Function with Array Methods :

// let numbers = [1, 2, 3, 4, 5]

// let squared_nums = numbers.map(num => num * num)

// console.log(squared_nums);





// Question no 75 :
// Variable Scope :

// function outer() {
//     let x = 20

//     function inner() {
//         console.log(x);
//     }
//     inner()
// }

// outer()




// Question no 76 :
// Closure :
// function createCounter() {
//     let count = 0

//     return function () {
//         ++count
//         console.log(count);
//     }
// }

// let counter1 = createCounter();
// let counter2 = createCounter();
// counter1()
// counter1()

// counter2()
// counter2()






// Questoin no 77 :
// Simple Default Parameters :

// function greet(name, message = "Hello") {
//     console.log(message + " " + name);
// }

// // Calling without custom greeting
// greet("Aaraiz")

// // Calling with custom greeting
// greet("Aaraiz", "Good Morning")





// Question no 78 :
// Default Parameters with Other Arguments :
// function area(width = 10, height = 5) {
//     return width * height
// }

// // Calling without custom greeting
// console.log(area());

// // Calling with custom greeting
// console.log(area(8, 5));






// Question no 79 :
// Square Numbers :
// let numbers = [1, 2, 3, 4, 5]
// let mapped = numbers.map(num => num * num)
// console.log(mapped);





// Question no 80 :
// Convert to Uppercase :
// let words = ["apple", "banana", "cherry"]
// let mapped_words = words.map(word => word.toUpperCase())
// console.log(mapped_words);




// Question no 81 :
// Filter Even Numbers :
// let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// let even_numbers = numbers.filter(num => num % 2 === 0)

// console.log(even_numbers);





// Question no 82 :
// Filter Long Words :
// let words = ["apple", "banana", "cherry", "date"];
// let long_words = words.filter(word => word.length > 5)

// console.log(long_words);





// Question no 83 :
// Log Numbers :
// let numbers = [1, 2, 3, 4, 5]

// numbers.forEach(num => {
// console.log(num);
// })





// Question no 84 :
// Log Word Lengths :
// let words = ["apple", "banana", "cherry"]

// words.forEach(word => {
//     console.log(word);
// })




// Question no 85 :
// Sum of Numbers :
// let numbers = [1, 2, 3, 4, 5]

// let sum = numbers.reduce((acc, num) => {
//     return acc + num
// }, 0)

// console.log(sum);





// Question no 86 :
// Concatenate Strings :
// let str = ["Hello", "world", "this", "is", "JavaScript"]

// let sentence = str.reduce((acc, word) => {
//     return acc + " " + word
// })

// console.log(sentence);





// Question no 87 :
// Check for Even Number :

// let numbers = [1, 3, 5, 7, 8]

// some() returns true if the condition is true on a single value of an array else returns false
// let some_numbers = numbers.some(num => num % 2 === 0)

// console.log(some_numbers);



// Question no 88 :
// Check for Long Word :
// let words = ["apple", "banana", "cherry", "date"];

// // some() returns true if the condition is true on a single value of an array else returns false
// let long_words = words.some(word => word.length > 5)
// console.log(long_words);



// Question no 89 :
// Check All Even Numbers :

// let numbers = [2, 4, 6, 8]

// // every() returns true if the condition is true every single value of an array else returns false
// let every_num = numbers.every(num => num % 2 === 0)

// console.log(every_num);




// Question no 90 :

// let words = ["elephant", "giraffe", "hippopotamus"]

// // every() returns true if the condition is true every single value of an array else returns false
// let long_words = words.every(word => word.length > 5)
// console.log(long_words);




// Question no 91 :
// Find First Even Number :

// let numbers = [1, 3, 5, 7, 8]

// //find returns the first value of the array that matches the condition and does not return any value other than the first 
// // if any of the value in the array does not  matches the condition it returns undefined 
// let find_numbers = numbers.find(num => num % 2 === 0)

// console.log(find_numbers);



// Question no 92 :
// Find Long Word :

// let words = ["apple", "banana", "cherry", "date"];

// let finds_words = words.find(word => word.length > 5)

// console.log(finds_words);




// Question no 93 :
// Find Index of First Even Number :

// let numbers = [1, 3, 5, 7, 8]

// // findIndex() returns the index number of the first value on which the condition is true does not return any other index than the first
// // if any of the value in the array does not matches the condition it returns index (-1) 

// let some_numbers = numbers.findIndex(num => num % 2 === 0)

// console.log(some_numbers);



// Question no 94 :
// Find Index of Long Word :

// let words = ["apple", "banana", "cherry", "date"];
// let long_words = words.findIndex(word => word.length > 5)
// console.log(long_words);




// Question no 95 :
// Promise Chain :

// function fetchData() {
//     return new Promise((resolve, reject) => {
//         // Data
//         let data = { id: 1, name: "Aaraiz" }

//         // async operation
//         setTimeout(() => {
//             resolve(data)
//         }, 2000)
//     })

// }

// fetchData().then((data) => {
//     console.log(data);
// })




// Question no 96 :
// Error Handling :
// function fetch_userdata() {
//     return new Promise((resolve, reject) => {
//         // User data
//         let user = {
//             name: "Aaraiz"
//         }
//         // async operation
//         setTimeout(() => {
//             // If the user object does not have an age property,
//             // reject the promise with an error message
//             if (!user.age) {
//                 reject("Error: Age property is missing")
//             }
//             // If the user object has an age property,
//             // resolve the promise with user data
//             else (resolve(user))
//         }, 2000)
//     })
// }


// // Calling the function
// fetch_userdata()
//     // .then runs when the promise is successfully resolved
//     .then((data) => {
//         console.log("User data :", data);
//     })
//     // .catch handles promise rejection errors
//     .catch((error) => {
//         console.log(error);
//     })




// Question no 97 :
// Simulate Network Request :

// function get_weather() {
//     return new Promise((resolve, reject) => {
//         // wait 1 second (fake server delay)
//         setTimeout(() => {
//             // random true or false
//             let is_success = Math.random() > 0.5
//             // if true, send data
//             if (is_success) {
//                 resolve({
//                     city: "Karachi",
//                     temperature: "32°C",
//                     condition: "Sunny"
//                 });
//             }
//             // if false, send error
//             else {
//                 reject("Error: Failed to fetch weather data")
//             }
//         }, 1000)
//     })
// }
// // calling function
// get_weather()
//     // if success
//     .then((data) => {
//         console.log("Weather Data:", data);
//     })
//     // if error
//     .catch((error) => {
//         console.log(error);
//     });





// Question no 98 :
// Simple async Function :

// function delay(ms) {
//     return new Promise(resolve => setTimeout(resolve, ms));
// }

// async function say_hello() {
//     await delay(2000)
//     console.log("Hello, world!");

// }

// say_hello()



// Question no 99 :
// Fetch Data with async/await :
// function fetchUserData() {
//     return new Promise((resolve, reject) => {


//         let user = {
//             name: "Aaraiz",
//             age: 20
//         };

//         setTimeout(() => {

//             // if age is missing → error
//             if (!user.age) {
//                 reject("Error: Age is missing");
//             }
//             else {
//                 resolve(user);
//             }
//         }, 2000);

//     });
// }

// // async function
// async function getUserData() {

//     try {
//         // wait for data
//         let data = await fetchUserData();

//         // success message
//         console.log("User Data:", data);

//     } catch (error) {

//         // error message
//         console.log("Error caught:", error);
//     }
// }


// // call function
// getUserData();




// Question no 100 :
// Fetch and Process Data :
// function fetchUser() {
//     return new Promise((resolve) => {

//         setTimeout(() => {
//             resolve({
//                 id: 1,
//                 name: "Aaraiz",
//                 age: 20
//             });
//         }, 1000);

//     });
// }

// // Function to fetch posts for a user
// function fetchPosts(userId) {
//     return new Promise((resolve) => {

//         setTimeout(() => {
//             resolve([
//                 "Post 1 by user " + userId,
//                 "Post 2 by user " + userId,
//                 "Post 3 by user " + userId
//             ]);
//         }, 1000);

//     });
// }

// // Async function to get user + posts
// async function getUserAndPosts() {

//     // get user data
//     let user = await fetchUser();
//     console.log("User Data:", user);

//     // get posts using user id
//     let posts = await fetchPosts(user.id);
//     console.log("User Posts:", posts);
// }

// // call function
// getUserAndPosts();



// Question no 101 :
// Error Handling in async/await :
// function fetchUser() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             let user = null; // simulating user not found

//             // if user not found (error)
//             if (!user) {
//                 reject("Error: User not found");
//             }
//             else {
//                 resolve(user);
//             }
//         }, 1000);
//     });
// }

// // Async function to get user info
// async function getUserInfo() {
//     try {
//         // wait for user data
//         let data = await fetchUser();
//         // if success
//         console.log("User Data:", data);
//     } catch (error) {
//         // if error happens
//         console.log("Error caught:", error);
//     }
// }
// // call function
// getUserInfo();




// Question no 102 : 
// Simulate API Calls :
// function apiCall() {
//     return new Promise((resolve, reject) => {

//         // random delay (1 to 3 seconds)
//         let delay = Math.random() * 2000 + 1000;

//         setTimeout(() => {
//             // random success or failure
//             let success = Math.random() > 0.2;
//             if (success) {
//                 resolve("Data received after " + Math.round(delay) + "ms");
//             } else {
//                 reject("API Error: Something went wrong");
//             }
//         }, delay);

//     });
// }

// // Async function to call API 3 times in sequence
// async function getData() {
//     try {
//         let result1 = await apiCall();
//         console.log("Call 1:", result1);

//         let result2 = await apiCall();
//         console.log("Call 2:", result2);

//         let result3 = await apiCall();
//         console.log("Call 3:", result3);

//     } catch (error) {
//         console.log("Error caught:", error);
//     }
// }

// // run function
// getData();


