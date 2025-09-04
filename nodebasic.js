// function add(a,b){
//     return a+b;
// }

// var add=function(a,b){
//     return a+b;
// }

// var add=(a,b)=>{
//     return a+b;
// }

// var add=(a,b)=>(a+b);
// let s=add(98,3);
// console.log(s);
// (function(){
//     console.log("hello");
// })();

// function callback(){
//     console.log("mai bula rha hun");
// }
// callback();//callback ka kaam hai ki jab koi main kaam khatam ho jaye ye(dusra kaam shuru karna)

// function mainkaam(a,b,callback){
    // main kaam
//     let result = a+b;
//     console.log(result);//jaise hi main kaam khatam hota hai, ye dusra kaam(callback) start kr diya.
//     callback();
// }
// mainkaam(2,3,callback);
//jo function kisi main function ke andar call ho rha hai use callback function kehte hain agar yahan callback ki jagah prince hota to wo prince function callback function kehlata.


// function prince(){
//     console.log("mai prince hun");
// }

// let mallu=function mukhya(a,b,prince){
//     let result=a*b;
//     console.log(result);
//     prince();
// }
// mallu(2,3,function prince(){
//     console.log("mai prince hun");
// });

// mallu(2,3,()=>console.log("mai prince hun"));

//ab prince function bahar likhne ke bjay inline bhi likh skte hain.

// var fs=require("fs");
// var os=require("os");
// var user=os.userInfo();
// console.log(user);
// console.log(user.username);

// fs.appendFile('greeting.txt', `Hello ${user.username}\n`, (err) => {
//     if (err) throw err;
//     console.log('The "data to append" was appended to file!');
// });

// console.log(fs)
const notes=require('./notes.js');
var _=require('lodash');

var age=notes.age;
// console.log(age);//aise age nhi milega ise(age) export krna padega yahan.
//after module.exports ye age dega.
// console.log(age);

// var res=notes.addNumber(age,3);
// console.log(res);

// var data=['person','person',1,2,2,1,'name','same']
// var filter=_.uniq(data);
// console.log(filter);

// console.log(_.isString("flk"));

const jsonString='{"name":"John", "age":30, "city":"New York"}';
const jsonData=JSON.parse(jsonString);
console.log(jsonData);
const jsonStringify=JSON.stringify(jsonData);
console.log(jsonStringify);