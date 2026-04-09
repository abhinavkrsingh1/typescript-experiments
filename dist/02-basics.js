"use strict";
// Primitives
let username = "Abhinav";
let age = 24;
let isAdmin = true;
// Arrays
let numbers = [1, 2, 3, 4];
let names = ["Abhinav", "AbhinavCoder"];
//tuples
let person = ["Abhinav", 34];
//enum
var Color;
(function (Color) {
    Color[Color["Red"] = 0] = "Red";
    Color[Color["Blue"] = 1] = "Blue";
    Color[Color["green"] = 2] = "green";
    Color[Color["Black"] = 3] = "Black";
})(Color || (Color = {}));
let favoriteColor = Color.Black;
//any(avoid when possible)
let randomValue = 10;
randomValue = "Abhinav";
randomValue = true;
//Unknow (safer than any)
let userInput;
userInput = 5;
userInput = "text";
//Void function (for function that don't return )
function subscribe(Message) {
    console.log(message);
}
// null and undefined
let nullValue = null;
let undefinedValue = undefined;
