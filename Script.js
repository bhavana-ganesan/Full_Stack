// console.log("Hello World");
// var a;
// a=10;
// var a="Bhavana";
// console.log(a);

// let b;
// b=20;
// b=25;
// console.log(b);

// const c=30;
// console.log(c);

// var a=10;
// var b="10";
// console.log(a!=b);
// console.log(a!==b);

// var mark=10;
// var name="Bhavana";
// var present=true;
// var bigInt=123456789n;
// var sym=Symbol('h1');
// var a;
// var b=null;

// console.log(typeof mark);
// console.log(typeof name);
// console.log(typeof present);
// console.log(typeof bigInt);
// console.log(typeof sym);
// console.log(typeof a);
// console.log(typeof b);

// //Non - Primitive
// var arr=[1,2,3,4];
// console.log(typeof arr);

// var obj={
//     name : "Bhavana",
//     dept : "EEE"
// }
// console.log(typeof obj);

// var flag=false;
// if(flag){
//     const b=10;   
//     console.log("if conditon");
// }
// console.log(b);

// var num=9;

// if(num%2==0){
//     console.log(`${num} is even number`);
// }
// else{
//     console.log(`${num} is odd number`);
// }

// var mark=98;
// if(mark>=90){
//     console.log("O grade");
// }
// else if(mark>=70){
//     console.log("A grade");
// }
// else if(mark>=50){
//     console.log("b grade");
// }
// else{
//     console.log("fail");
// }

// let add=(a,b) =>{
//     console.log(a+b);
// }
// add(10,20);

// var sub = () =>{
//     console.log(10-20);
// }
// sub();

// 

// var arr = [1,2,3,4,5];

// var mulTwo=arr.map((n)=>n*2);
// console.log(mulTwo);

// var even = arr.filter((n)=>n%2!==0);
// console.log(even);

// var sum = arr.reduce((tot,n)=>tot+n,0);
// console.log(sum);

// var evenSum = arr.filter(n=> n%2==0)
//                 .reduce((tot,n)=>tot+n,0);
// console.log(evenSum);               

// var evenTotal = arr.map((ele)=>ele*2)
//                .filter((ele)=>ele%2==0)
//                .reduce((tot,ele)=>tot+ele,0);
// console.log(evenTotal);               

// var arr=[1,2];

// var newArr = [...arr,3,4,5];
// console.log(newArr)

// var arr = [{
//     name:"Bhavana",
//     mark:89
// },
// {
//     name:"Raja",
//     mark:99
// }
// ];

// vae newStud = [...stud,{
//     name:"Divya",
//     mark:99
// }]

// console.log(newStud)

// var arr=[1,2,3,4,5];

// for(let ind in arr){
//     console.log(ind);
// }

// for(let val of arr){
//     console.log(val);
// }

// var obj= {
//     name:"Bhavana",
//     email:"bhavana.g2025eee@sece.ac.in",
//     mobile:9443578771,
//     mark:99,
//     present:true
// }

// for(let key in obj){
//     console.log(key +" : "+obj[key]);
// }

// const result = (message) =>{
//     console.log(message);
// }

// const add=(a,b,result) =>{
//     result(a+b);

// }

// add(10,20,result);

// const promise = new Promise((reject,resolve)=>{
//     var success = true;
//     if(success){
//         return resolve("API Works");
//     }

//     else{
//         return reject("FETCH Failed");
//     }
// })

// setTimeout(()=>{
//     console.log("Hello Everyone");
// },5000)

// promise.then((message)=>console.log(message))
//      .catch((err)=>console.log(err));

