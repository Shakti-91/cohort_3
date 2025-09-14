/*
setTimeout(function(){
    console.log("hi");
    setTimeout(function(){
        console.log("hello");
        setTimeout(function(){
            console.log("hi there")
        },5000)
    },3000)
},1000);
//promisified version

function setTimeoutPromise(ms){
    return new Promise((resolve) => {
        setTimeout(resolve,ms);
    })
}

setTimeoutPromise(1000).then(function(){
    console.log("1");
    return setTimeoutPromise(3000)
}).then(function(){
    console.log("2");
    return setTimeoutPromise(5000)
}).then(function(){
    console.log("3");
})
    */

// await version
function lalal(ms){
    return new Promise((resolve, reject) => {
        setTimeout(resolve,ms);
    })
}

async function solve() {
    await lalal(1000);
    console.log("hi");
     await lalal(3000);
    console.log("hello");
     await lalal(5000);
    console.log("hi there");
}
solve();

 const fs = require("fs");

function readFilePromisified(filePath) {
  return new Promise(function (resolve, reject) {
    fs.readFile(filePath, "utf-8", function (err, data) {
      if (err) {
        reject(err);
      } else {
        resolve(data);
      }
    });
  });
}

function onDone(data) {
  console.log(data);
}

function onError(err) {
  console.log("Error: " + err);
}

readFilePromisified("baiscs/a.txt").then(onDone).catch(onError);
