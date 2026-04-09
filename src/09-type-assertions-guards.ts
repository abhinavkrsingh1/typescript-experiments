// Type assertions 

let someValue : unknown = "Hello Abhinav!";
let strLength:number = (someValue as string).length;
let strLength1:number = (<string>someValue).length