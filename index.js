// console.log("hello the skghklsdhflisndfkjlhdilrkf world ");
// let a = 10;
// let b = 30;

// let sum = a + b;
//
//  console.log(sum);


// let name = "rohit khadse"
//  let age = 47;
//  if (true) {
//     let c = 80;
//     age = 56;
//  console.log(c);
//  console.log(age);

//  }

 
// data types 
// premitive data types
// 1. string
// 2. number
// 3. boolean
// 4. null
// 5. undefined

// non premitive data types
// 1. object
// 2. array
//  let a = 10;
//  let b = 2.23;
//  console.log( a + b);

//  // string 
//  let c = ' shruti kadu'
//  let d = 'tanvi kadu';
//  console.log(c,d);

// // boolean 

//  let login = true;
//  let f = false;
//    console.log(login,f);

//    // null
//    let num = 12345678n;
//    console.log(num);

//    let weather = null;
//    console.log(weather);

//   const id1 = Symbol("id");
//   console.log(id1);

// let arr = [1,1,2,,23,23,4,3,4,34,3];
// console.log(arr);

//     let user = {
//    name : "tejas khadse",
//    account : 13235713575,
//    age : 56,
//    category: 'gen'

//     }

//     function add (){
//         console.log("hello world");

//     }
//     add();

// let a = 10;
// let b = a;
// b = 20;
// console.log(a,b);

//   console .log ( 2 + 5);
//   console .log ( 2 - 5);
//   console .log ( 2 * 5);
//   console .log ( 2 / 5);
//   console .log ( 2 % 5);

//    console.log ( 2 ** 5);

  
//   let x = 40;
//   let y = 20;

//   console.log(x <= y);

//  let a = "121ac";
//   let b = Number(a);

//   console.log(b);

//  console. log( Number(null));
 


// let a= 0.1;
// let b = 0.2;
// let c = a+b;

// console .log( c);


//    let age = 20;
//       if (age<18){

//       console.log (" Kid")
//    }
//    else if (age>=60) {
//     console.log("Old");
//    }
//    else {
//     console.log("young");
//    }
      // file read hks
    //   const fs = require("fs");
    //   const contents = fs.readFileSync("a.txt", "utf-8");
    //   console.log(contents);

    //   for ( let i=0; i< 100; i++);{
    //     console.log(i);
    //   }


    // function sum ( a,b ){
    //     return a + b;
    // }
     
    //  function sub(a ,b){
    //     return a-b;
    //  }
    //   function doArithmetic (a,b,operation){
    //     if( whatToDO == 'sum'){
    //         let s = sum (a,b);
    //     return s;
    // }


    //    if (whatToDO == "sum"){
    //       let s = sub (a,b);
    //       return s;
        
    //    }


    //   }

    //  const ans1 = doArithmetic(1,2," sum");
    //  const ans2 = doArithmetic(1, 2, 'sub');






// all value calculation in one function

//     function allOperations(a, b) {
//     return {
//         sum: sum(a, b),
//         multiply: multiply(a, b),
//         subtract: subtract(a, b),
//         divide: divide(a, b)
//     };
// }

// console.log(allOperations(10, 5));

      
//   function sum(a,b){
//     return a + b;
// }

// function multiply(a,b){
//     return a * b;
// }
// function subtract(a,b){
//     return a - b;
// }
// function divide(a,b){
//     return a / b;
// }
// function doOperation( a, b , operation){
//     return operation( a , b)
// }
// // console.log(sum(67, 2))
// console.log(doOperation(67, 2, multiply));
// console.log(doOperation(56, 5, sum));
// console.log(doOperation(150, 5, multiply));
// console.log(doOperation(105, 5, subtract));
// console.log(doOperation(1035, 5, divide));

//  const fs = require("fs");

// function fileReadCallback(err, contents) {
//     if (err) {
//         console.log(err);
//         return;
//     }

//     console.log(contents);
// }

// fs.readFile("a.txt", "utf-8", fileReadCallback);
// let s = 0;
// for (let i = 0; i < 100000; i++) {
//     s += 1;
// }
// console.log(s);
// wait for 1 second

//     const a = 1;
//     const b = 2;

//     console.log(a);
//     console.log(b);
//    for (let i = 0; i < 1000000000; i++){

//    }
//     console.log( a+ b);


//almost one second delay 

// const a = 1;
// const b = 2;

// console.log(a);
// console.log(b);
// let beforeTime = Date.now();
// for (let i = 0; i < 1000000000; i++){
// let currentTime = Date.now();
// if (currentTime - beforeTime >= 1000){
//     break;
// }

// }
// console.log(a+b);
