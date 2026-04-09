// // Types alias

// type Ponit = {
//     x:number;
//     y:number;
// }

// let point : Ponit = {x:10 , y:20};

// type ID = string  | number;

// let userId : ID = "abhinav123";
// let productId:ID = 456;

// // interfaces can be extended , type aliases cannot

// interface Animal{
//     name:string;

// }
// interface Dog extends Animal{
//     breed:string;
// }
// let myDog: Dog = {
//     name:"Buddy",
//     breed:"Golden Retriver"
// }

//interfaces can be declared multiple and will merge

interface Animal{
    name:string;
}
interface Animal{
    age:number;
}

let dog:Animal = {
    age:23,
    name:"Buddy",
   
}