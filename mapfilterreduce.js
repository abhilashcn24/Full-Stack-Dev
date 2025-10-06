const num=[1,2,3,4,5,6,7,8,9];

const odd=num.filter(n=>n%2!==0);
console.log("odd numbers",odd);

// //map:
 const doubledOdd=odd.map(n=>n*2);
 console.log("doubleOdd numbers",doubledOdd);
 //reduce
 const sum=num.reduce((sum,n)=>sum+n,0);
 console.log(sum);

 let students=[
    {name:"abhilash", marks:66},
    {name:"chandan",marks:67},
     { name: "akshaay", marks: 98 }
 ];

 let  cgpa=students.map(n=>{
    return {
        name:n.name,
        cgpa:(n.marks/9.5)
    }}
 );
 let topStudents=cgpa.filter(s=>s.cgpa>=9);

 let totalTop=topStudents.reduce((count)=>count+1,0);
 console.log(cgpa);
console.log(topStudents);
console.log(totalTop);