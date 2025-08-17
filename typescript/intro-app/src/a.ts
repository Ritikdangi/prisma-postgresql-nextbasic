const x : number = 1;
console.log(x);

function sum(a: number, b: number): number {
    return a + b;
}

function getsum(sums: (a: number, b: number) => number, x: number, y: number): number {
    return sums(x, y); // Calls the passed-in function with arguments x and y
}

// Example usage:
console.log(getsum(sum, 5, 10)); // Outputs 15


// interface is used for object 
   interface User {
       fname : string ,
       lname : string,
       age : number 
     email? : string //optional
   };
 // to pass object as argument 
   function islegal(user : User){
    if(user.age > 18) console.log("eligible for vote ");
    else console.log(" not eligible for vote ");
   }

   islegal({
    fname : " ritik",
    lname : " dangi",
    age : 19
   });


   interface Person {
    name: string;
    age: number;
    greet(phrase: string): void;
}

class Employee implements Person {
    name: string;
    age : number;

    constructor(n: string, a: number) {
        this.name = n;
        this.age = a;
    }

    greet(phrase: string) {
        console.log('${phrase} ${this.name}');
    }
}

const e = new Employee("ritik",20);
console.log(e.age);





// type 
// type is very similar to interface  but cant use to implement class 

type  User2 =  {
    fname : string ,
    lname : string,
    age : number 
  email? : string //optional
};
// type can do some  other things 
// 1union 
type id  = number | string ;
 // id can be num and string
function getid(  ids : id ){
  console.log(ids);
}
getid(1);
getid("1");

// 2intersection - type which can have multiple propertty of type and interfsce

type Employee2 = {
    name : string 
};
interface Manager  {
    name : string ;
     date  : Date 
};

type Teamlead = Employee2 & Manager ; // all unique propert of both name , date
  
const t : Teamlead ={
    name : "ritik",
    date :  new Date()
};


// Arrays in ts (using type)
 
type Numberarr = number[];
 // if it is object then like user :  Uer[]
function maxvalue(arr : Numberarr){
 
     let max = 0;
     for(let i =0; i<arr.length ; i++ ){

        if(arr[i]>max) max = arr[i];
     }
  return max;
}

maxvalue([1,2,3]);


// ENUMS in ts

// it allows to create human readable way to represnt set of constant variable 
// up down key as function argument what should be thier datatype 

enum Directions{
  up = "up",
  left = "left",
  down="down" ,
  right = "right"
}
function doSomething(keypress : Directions ){
   if(keypress == Directions.up){
    // do something 
   }
}
doSomething(Directions.up);

// Generics 
// language independent concept  like template in c+++
// parameter can be like type t = string |number so what will return depend on argument 
function identity <T>(arg : T[]){
    return arg[0];

}
const value1 = identity<string>(["abc", "ab"]);
const value2 = identity<number>([1,2,3]);
value1.toUpperCase();

// exporting and importing module in ts 

//1 default export .. isme u can import with any name 
 const a =1;
 export default a ;

 // importing default with any name like 
 // import ritik  from "./src/a" ;  -- 1

 // import express from "expresses";
 // if its not default then 
 // const b = 1;
 //export b;
 /// impoerting as --import {b}  from "./src/a" ;


 // other wasy --- module.export{ const a =1; }