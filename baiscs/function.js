 function sum(a,b){
    return a+b;
 }

 let x=sum(2,"dd");
 console.log(x);

 function check(a){
    if(typeof a == "number"){
        if(a%2==1)console.log("num is odd");
        else console.log("num is even");
    }
    else console.log("please enetr a valid feild");
 }

 check(5);
 check("dvs");

 function continueSum(n){
    let sum=0;
    for(let i=1;i<=n;i++){
        sum+=i;
    }
    console.log(sum);
 }

 continueSum(55);

 function object(u){
    console.log(`hello mr/mis ${u.name} your age is ${u.age}`);
 }

 let user={
    name:"shakti",
    age:21
 };
 object(user);

 const nums=[4,2,5,6,8,9,5,3,2,4];
 
 let nums2=nums.filter(u=>u%2==0);
 console.log(nums2);

 const user2=[{
    namee:"shakti",
    age:21
 },{
    namee:"jatin",
    age:15
 },{
    namee:"dev",
    age:33
 }];

 let usser=user2.filter(u=>u.age>=18);
 console.log(usser);