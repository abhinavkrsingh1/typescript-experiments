//interface
interface User{
    name:string;
    age:number;
    email?:string // optional propeerty
    readonly id : number; // readonly propety
}


// object type annotations
let user : User = {
    name:"Abhinav",
    age:24,
    id:1
    
}
// interfaces with method
interface Product{
    name:string;
    price:number;
    getDiscount(percent:number):number;
}

let laptop:Product = {
    name:"MacBook pro",
    price:3999,
    getDiscount(percentage:number):number{
        return this.price * (percentage/100);
    },
};