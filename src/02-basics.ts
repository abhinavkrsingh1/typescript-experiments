// Primitives
let username: string = "Abhinav";
let age: number = 24;
let isAdmin: boolean = true;

// Arrays
let numbers: number[] = [1, 2, 3, 4];
let names: string[] = ["Abhinav", "AbhinavCoder"];

//tuples
let person: [string , number] = ["Abhinav", 34];

//enum

enum Color {
    Red,
    Blue,
    green,
    Black
}
let favoriteColor:Color = Color.Black;

//any(avoid when possible)

let randomValue:any = 10;
 randomValue="Abhinav";
 randomValue=true;

 //Unknow (safer than any)
 let userInput:unknown;
 userInput=5;
 userInput="text";

 //Void function (for function that don't return )
 function subscribe(Message:string):void{
    console.log(message);
 }


 // null and undefined

 let nullValue:null = null;
 let undefinedValue:undefined=undefined;

