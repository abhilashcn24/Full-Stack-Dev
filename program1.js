console.log("hello this is Abhilash!");
console.log(135)
let person={
    name:'rahul',
    age:21,
    usn:4n,
};
console.log(person);
let name='abhilash';
console.log(name);
let isFollow = true;
console.log(isFollow);
let no = 32;
console.log(no);
let ui = 'abhilash';
ui=26;
ui ="++";
console.log(ui);

console.log("Initial Object",person);
console.log("Initial Object", person.name);
console.log("Initial Object", person["usn"]);
person.age=30;
person["usn"]="4NI23CS003";
console.log("Initial Object", person);
person.country="India";
person["gender"]="male";
console.log("Initial Object", person);
person.address={
    
    main:"second main"

};
console.log(person.address.street);
person.greet=function() {
    return "hello,"+this.name+" you belong to "+this.country
};
console.log(person.greet());
console.log('street' in person.address);
 person.address["street"]="nrupathunga road";
// person.address.street="urs road";
console.log(person.address);

let name1=prompt("enter your name");
if(name1=='Abhi'){
alert("welcome "+name1+" !");}
else {
    alert("invalid authorization");
}

