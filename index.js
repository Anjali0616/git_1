// // // // /// wap to add two numbers
// // // // let firstNumber = 15;
// // // // let secondNumber = 25;

// // // // let sum = firstNumber + secondNumber;
// // // // console.log("Sum of",+firstNumber+"and", secondNumber, "is", sum);
// // // // console.log("Sum of", firstNumber, "and", secondNumber, "is",sum);

// // // // /// wap to subtract two numbers
// // // // let num1 = 50;
// // // // let num2 = 20;
// // // // let sub = num1 - num2;
// // // // console.log("Difference of", num1, "and", num2, "is", sub);

// // // // /// wap to multiply two numbers
// // // // let a = 5;
// // // // let b = 10;
// // // // let mul = a * b;
// // // // console.log("Product of", a, "and", b, "is", mul);

// // // // /// wap to divide two numbers
// // // // let x = 100;
// // // // let y = 4;
// // // // let div = x / y;
// // // // console.log("Quotient of", x, "and", y, "is", div);

// // // // /// wap to find the modulus of two numbers
// // // // let p = 29;
// // // // let q = 6;
// // // // let mod = p % q;
// // // // console.log("Modulus of", p, "and", q, "is", mod);

// // // // console.log("1789%10"); //9
// // // // console.log("1789%100"); //89
// // // // console.log("1789%1000"); //789

// // // // //if

// // // // if(4>2){
// // // // console.log("4 is greater than 2");
// // // // }

// // // // if(firstNumber>secondNumber){
// // // // console.log("hello");
// // // // }
// // // // else{
// // // // console.log("hi");
// // // // }

// // // // // wap to find the greatest of two numbers
// // // // let first = 45;
// // // // let second = 30;
// // // // if(first>second){
// // // //     console.log(first,"is greater than ",second);
// // // // }
// // // // else{
// // // //         console.log(second,"is greater than ",first);
// // // //     }


// // // // // wap to find the greatest of three numbers
// // // // let Num1 = 10;
// // // // let Num2 = 20;
// // // // let Num3 = 11;
// // // // if(Num1>Num2 && Num1>Num3){
// // // //     console.log(Num1,"is the greatest");
// // // // }
// // // // else if (Num2>Num1 && Num2>Num3){
// // // //     console.log(Num2,"is the greatest");
// // // // }
// // // // else{
// // // //     console.log(Num3,"is the greatest");
// // // // }

// // // // // wap to find the positive or negative number
// // // // let number = -5;
// // // // if(number>=0){
// // // //     console.log(number,"is a positive number");
// // // // }
// // // // else{
// // // //     console.log(number,"is negative number");
// // // // }

// // // // // wap to find the even or odd number
// // // // let number1 = 8;
// // // // if(number1%2==0){
// // // //     console.log(number1,"is an even number");
// // // // } else {
// // // //     console.log(number1,"is an odd number");
// // // // }

// // // // // wap to find the leap year
// // // // let year = 2020;    
// // // // if((year%4==0 && year%100!=0) || (year%400==0)){
// // // //     console.log(year,"is a leap year");
// // // // } else {
// // // //     console.log(year,"is not a leap year");
// // // // }

// // // // // wap to check grade of a student
// // // // let score = 80;
// // // // if(score>=90){
// // // //     console.log("Your grade is A+");
// // // // } else if(score>=80){
// // // //     console.log("Your grade is A");
// // // // } else if(score>=70){
// // // //     console.log("Your grade is B+");
// // // // } else if(score>=60){
// // // //     console.log("Your grade is B");
// // // // } else {
// // // //     console.log("You have failed");
// // // // }


// // // // loop

// // // // // wap to print numbers from 1 to 10

// // // //interation statement
// // // // let i = 2;
// // // // while (i<=5){
// // // //     console.log(i);
// // // //     i++;
// // // // }

// // // // for(let i=0; i<=5; i++){
// // // //     console.log(i);
// // // // }

// // // // // do while
// // // // let j = 1;
// // // // do{
// // // //     console.log(j);
// // // //     j++;
// // // // }while(j<=5);

// // // // let sum = 0;
// // // // let num = 1234;
// // // // let lastDigit;
// // // // while(num!=0){
// // // //     lastDigit = num % 10;
// // // //     sum = sum + lastDigit;
// // // //     num=parseInt(num/10);
// // // // }
// // // // console.log("Sum of digits is", sum);

// // // // let numb = 54321;
// // // // let rev = 0;
// // // // let LD;
// // // // while(numb!=0){
// // // //     LD = numb % 10;
// // // //     rev = rev * 10 + LD;
// // // //     numb = parseInt(numb/10);
// // // // }
// // // // console.log("Reversed number is", rev);

// // // // let a = prompt("Enter first number:");
// // // // let b = prompt("Enter second number:");
// // // // alert(sum = parseInt(a) + parseInt(b));
// // // // console.log("Sum of", a, "and", b, "is", sum);

// // // // functions-A method is a block of code that runs only when it is called, and it can return a value or perform an action.
// // // // called to be executed , it accept value from outside and operate on it and return value
// // // // we can reuse the code, also create variable, operation, output etc inside function

// // // // function add(a, b){
// // // //     console.log("Sum is", a + b);
// // // //     console.log("Hello from add function");

// // // //     return a + b;
// // // // }
// // // // add(10, 20);
// // // // add(5, 15);
// // // // add(100, 200);//argument


// // // // create a function to accept two numbers and console the sum, difference, product, quotient and modulus

// // // // function sum(num1, num2){
// // // //     let sum = num1 + num2;
// // // //     console.log(sum);
// // // //     return sum;
// // // // }
// // // // sum(10, 5);
// // // // function difference(num1, num2){
// // // //     let diff = num1 - num2;
// // // //     console.log(diff);
// // // //     return diff;
// // // // }
// // // // difference(10, 5);

// // // // function product(num1, num2){
// // // //     let prod = num1 * num2;
// // // //     console.log(prod);
// // // //     return prod;
// // // // }
// // // // product(10, 5);

// // // // function quotient(num1, num2){
// // // //     let quot = num1 / num2;
// // // //     console.log(quot);
// // // //     return quot;
// // // // }
// // // // quotient(10, 5);

// // // // function modulus(num1, num2){
// // // //     let mod = num1 % num2;
// // // //     console.log(mod);
// // // //     return mod;
// // // // }
// // // // modulus(10,5);

// // // // // a function to find remainder when a number is divided by 10
// // // // function remainder(number){
// // // //     let rem10 = number % 10;
// // // //     console.log("Remainder when", number, "is divided by 10 is", rem10);
// // // // }
// // // // remainder(1789);

// // // // function getRemainder(number, divisor) {
// // // //     let rem = number % divisor;
// // // //     console.log("Remainder when", number, "is divided by", divisor, "is", rem);
// // // //     return rem;
// // // // }
// // // // getRemainder(1789, 100);


// // // // // create a loop that can display multiplication table of 2

// // // // function twotimesTable(num=2) {
// // // //     for (i = 1; i <= 10; i++) {
// // // //         console.log(num, "x", i,"=",i * num)
// // // //     }
// // // // }
// // // // twotimesTable()


// // // // create a function that can display n times table

// // // // function n_table(n) {
// // // //     for (i = 1; i <= 10; i++) {
// // // //         console.log(n, "x", i, "=", i * n)
// // // //     }
// // // // }
// // // // n_table(9)

// // // // function num(n) {
// // // //     for (i % 2 == 0;i <= 10; i++) {
// // // //         console.log(n, "/", i, "=", i / n)
// // // //     }
// // // // }
// // // // num(5)

// // // // factorial// reverse loop

// // // //countdown

// // // //array

// // // // const fruits=["mango","apple","banana","grapes","pine-apple"]
// // // // function showArray(){
// // // //     console.log(fruits)
// // // // }
// // // // showArray()

// // // // const fruits = ["mango", "apple", "banana", "grapes", "pine-apple"]
// // // // function showArray() {
// // // // for (i = 0; i <= 5; i++)
// // // //         console.log(fruits[i])
// // // //     }
// // // // showArray()
// // // ////////////////
// // // // ✅ 1. Print ONLY all product (category) names
// // // // menu.forEach((category) => {
// // // //     console.log(category.product);
// // // // });


// // // // Output:

// // // // beverages
// // // // breakfast
// // // // Dinner
// // // // MO:MO
// // // // Chowmein

// // // // ✅ 2. Print ALL item names inside every category
// // // // menu.forEach((category) => {
// // // //     console.log("Category:", category.product);

// // // //     category.options.forEach((item) => {
// // // //         console.log(" -", item.name);
// // // //     });
// // // // });

// // // // ✅ 3. Print item name + price together
// // // // menu.forEach((category) => {
// // // //     console.log("Category:", category.product);

// // // //     category.options.forEach((item) => {
// // // //         console.log(`${item.name} = Rs. ${item.price}`);
// // // //     });

// // // //     console.log("----------------");
// // // // });


// // // // Output example:

// // // // Category: beverages
// // // // Coke = Rs. 50
// // // // Fanta = Rs. 55
// // // // sprite = Rs. 60
// // // // Coke = Rs. 65
// // // // ----------------

// // // // const friends = ["sangita","abhit","ashok","binayak","sabina","rajaki"]

// // // // for(i=0;i<=friends.length-1;i++){
// // // //     console.log(friends[i])
// // // // }

// // // // let classes = [
// // // //   { name: "One A", grade: 1 },
// // // //   { name: "Two B", grade: 2 },
// // // //   { name: "Three C", grade: 3 }
// // // // ];

// // // // console.log(classes);

// // // // let studentsArray=["ram"]
// // // // let classfiv={
// // // //     grade="5";
// // // //     students:studendsArray;
// // // //     classTeacher:"Sita Maam";
// // // // }
// // // // console.log(classfiv)


// // // // create a menu representing datasets...menu-arry, beverags-obj,option-array of items*

// // // // create an object containing info of your laptop having keys/attribute brand ,price and build

// // // // let mylaptop = {
// // // //     name: "abc",
// // // //     brand: "dell",
// // // //     price: "1234"
// // // // }
// // // // console.log(mylaptop);


// // // // let menu = [
// // // //     {
// // // //         product: "beverages",
// // // //         options: [
// // // //             {name:"Coke", price:50},
// // // //             {name:"Fanta", price:55},
// // // //             {name:"sprite", price:60},
// // // //             {name:"Coke", price:65}
// // // //         ]
// // // //     },
// // // //     {
// // // //         product: "breakfast",
// // // //         options:[
// // // //             {name:"Boiled egg",price:30},
// // // //             {name:"Omelette and gram",price:60},
// // // //             {name:"Alu and gram",price:70},
// // // //             {name:"Tea and biscuit", price:80},
// // // //         ]
// // // //     },
// // // //     {
// // // //         product:"Dinner",
// // // //         options:[
// // // //             {name:"Veg",price:150},
// // // //             {name:"Buff",price:200},
// // // //             {name:"Chicken",price:250},
// // // //         ]
// // // //     },
// // // //     {
// // // //         product:"MO:MO",
// // // //         options:[
// // // //             {name:"Veg",price:150},
// // // //             {name:"Buff",price:200},
// // // //             {name:"Chicken",price:250},
// // // //         ]
// // // //     },
// // // //     {
// // // //         product:"Chowmein",
// // // //         options:[
// // // //             {name:"Veg",price:150},
// // // //             {name:"Buff",price:200},
// // // //             {name:"Chicken",price:250},
// // // //         ]
// // // //     },
// // // // ]
// // // // console.log(menu);


// // // // let hari={
// // // //     schoolname:"skillspark",
// // // //     grade: "5",
// // // //     roll:"2",
// // // // }

// // // // let harihome={
// // // //     nickname:"kancha",
// // // //     fathername:"abc",
// // // //     mothername:"abcd",
// // // // }
// // // // console.log(hari)


// // // // let person = {
// // // //     first_name: "john",
// // // //     last_name: "doe",
// // // //     age,
// // // //     website: "john@doe.com"
// // // // }
// // // // console.log('full name is' $ {person.first_name} $)

// // // // let monitor = {
// // // //     model: "smasung",
// // // //     hertz: 120
// // // // }

// // // // console.log(monitor);

// // // // let obj = {
// // // //     name: "Ram",
// // // //     name: "Hari",
// // // //     Name: "shyam"
// // // // }

// // // // console.log(obj.name); // what will it print
// // // // console.log(obj.Name); // what will it print

// // // // let person = {
// // // //     firstName: "Hari",
// // // //     lastName: "Kumar",
// // // //     country: "India"

// // // // }

// // // // let person = {
// // // //     firstName: "Hari",
// // // //     lastName: "Kumar",
// // // //     country: "India"

// // // // }
// // // // person.lastName="Bahadur"
// // // // person.country="Nepal"

// // // // console.log(`He is ${person.firstName} ${person.lastName} from ${person.country}`)

// // // // let person = {
// // // //     firstName: "Hari",
// // // //     lastName: "Kumar",
// // // //     contact: {
// // // //         ncell: 9808000000,
// // // //     }

// // // // }

// // // // let user ={
// // // //     username:"Abhit",
// // // //     email:"abs@gmail",
// // // //     password:"1234"
// // // // }
// // // // user.address="absdefg"
// // // // delete user.password
// // // // console.log(user)

// // // // let person = {
// // // //     firstName: "Hari",
// // // //     lastName: "Kumar",

// // // // }
// // // // person.country ="Nepal"
// // // // console.log(person)

// // // // let person = {
// // // //     firstName: "Hari",
// // // //     lastName: "Kumar",
// // // //     contact: {
// // // //         ncell: 9808000000,
// // // //     }

// // // // }
// // // // person.contact.ntc = "98028902992"
// // // // console.log(person)

// // // // let person = {
// // // //     firstName: "Hari",
// // // //     lastName: "Kumar",
// // // //     contact: {
// // // //         ncell: 9808000000,
// // // //         ntc: 9851000000
// // // //     }

// // // // };
// // // // person.address = {};
// // // // person.address.street="Balaju"
// // // // person.address.ward="16"
// // // // console.log(person)

// // // //spread operator

// // // // let user={
// // // //     user:"abhit",
// // // //     email:"abs@123gmail",
// // // //     password:"123"
// // // // }
// // // // let user2={
// // // //     user:"abc",
// // // //     email:"abc@gmail",
// // // //     password:"123"
// // // // }
// // // //destructure of object
// // // // const {username,phone,...rest}=user

// // // // console.log(user["email"])
// // // // console.log(description)

// // // //ways to access

// // // // const{email}=user
// // // // user["email"]
// // // // user.email

// // // //dataset for college

// // // // revise array



// // // // let departments = [
// // // //     {
// // // //     sub_1: "IT",
// // // //     sub_2: "Management",
// // // //     sub_3: "Engineering"
// // // //     }
// // // // ];

// // // // let faculties = [
// // // //     {
// // // //         name: "Ram",
// // // //         department: "IT",
// // // //         phone: 9808000000
// // // //     },
// // // //     {
// // // //         name: "Shyam",
// // // //         department: "Management",
// // // //         phone: 9811000000
// // // //     },
// // // //     {
// // // //         name: "Bishal",
// // // //         department: "Engineering",
// // // //         phone: 9822000000
// // // //     }
// // // // ];

// // // // let students = [
// // // //     {
// // // //         name: "Anji",
// // // //         department: "IT",
// // // //         year: "1st",
// // // //         address: {
// // // //             city: "Kathmandu",
// // // //             ward: 16
// // // //         }
// // // //     },
// // // //     {
// // // //         name: "Sangita",
// // // //         department: "Management",
// // // //         year: "2nd",
// // // //         address: {
// // // //             city: "Pokhara",
// // // //             ward: 5
// // // //         }
// // // //     },
// // // //     {
// // // //         name: "Abhit",
// // // //         department: "Engineering",
// // // //         year: "3rd",
// // // //         address: {
// // // //             city: "Butwal",
// // // //             ward: 11
// // // //         }
// // // //     }
// // // // ];

// // // // let courses = [
// // // //     {
// // // //         code: "IT101",
// // // //         name: "Programming Basics",
// // // //         department: "IT"
// // // //     },
// // // //     {
// // // //         code: "MG201",
// // // //         name: "Business Analytics",
// // // //         department: "Management"
// // // //     },
// // // //     {
// // // //         code: "EN301",
// // // //         name: "Civil Drawing",
// // // //         department: "Engineering"
// // // //     }
// // // // ];

// // // // console.log(departments);
// // // // console.log(faculties);
// // // // console.log(students);
// // // // console.log(courses);

// // // // let department = [

// // // // ]

// // // // const school={
// // // //     name:"BhanuBhakta",
// // // //     branch:[
// // // //         {
// // // //             name:"BhanuBhakta school",
// // // //             teachers:[
// // // //                 {
// // // //                     name:"Ram",
// // // //                     subject:"Math",
// // // //                     contact:{
// // // //                         ncell:"980373626",
// // // //                         ntc:"9806375367"
// // // //                     }
// // // //                 }
// // // //             ],
// // // //             class:[
// // // //                 {
// // // //                     name:"Nita",
// // // //                     class:"Nursery",
// // // //                     students:[
// // // //                     "sita","gita","rita"
// // // //                     ]
// // // //                 }
// // // //             ]
// // // //         }
// // // //     ]
// // // // }
// // // // console.log(school)

// // // // let friends=[
// // // //     "ram","shita","gita"
// // // // ]
// // // // console.log(friends.length)
// // // // //gives the length -3/0,1,2
// // // // friends.push("kritika")
// // // // // friends.pop()
// // // // // friends.shift()
// // // // // friends.splice(1,1)
// // // // let index=friends.indexOf("shita")
// // // // friends.splice(index,1)
// // // // console.log(friends)


// // // // let colorNames = ["white", "red", "blue", "green", "black"]


// // // // const colors = [
// // // //     { name: "white", hex: "#FFFFFF", rgb: "rgb(255, 255, 255)", arrayIndex: 0 },
// // // //     { name: "red", hex: "#FF0000", rgb: "rgb(255, 0, 0)", arrayIndex: 1 },
// // // //     { name: "blue", hex: "#0000FF", rgb: "rgb(0, 0, 255)", arrayIndex: 2 },
// // // //     { name: "green", hex: "#00FF00", rgb: "rgb(0, 255, 0)", arrayIndex: 3 },
// // // //     { name: "black", hex: "#000000", rgb: "rgb(0, 0, 0)", arrayIndex: 4 }
// // // // ];
// // // // console.log(`hex value of color ${colors[1].name} is ${colors[1].hex}`);
// // // // console.log(`hex value of color ${colors[4].name} is ${colors[4].hex}`);

// // // // for(i=0;i<colors.length-1;i++){
// // // //     console.log(`hex value of color ${colors[i].name} is ${colors[i].hex}`);
// // // // }


// // // // let colorNames = ["white", "red", "blue", "grin", "black"]

// // // // /* 
// // // //     index of color grin is 3
// // // //     to change the value of grin to green , we need to use its index 
// // // // */

// // // // colorNames[3] = "green"
// // // // console.log(colorNames);




// // // // let students = [
// // // //     {
// // // //         roll: 1,
// // // //         courses: ["Web", "Mobile"]
// // // //     },
// // // //     {
// // // //         roll: 2,
// // // //         courses: ["Machine Learning", "Mobile"]  // change mobile to Artificial intelligence via code
// // // //     }
// // // // ]
// // // // students[1].courses[1]="AI"
// // // // console.log(students)
// // // /////////////////////////////////////////////////////////////
// // // // const institution = {
// // // //     name: "Bhaktapur School & College",

// // // //     branches: [
// // // //         {
// // // //             branch_name: "Bhaktapur School - Main Branch",
// // // //             departments: [
// // // //                 {
// // // //                     name: "Primary Department",
// // // //                     head: "Mrs. Laxmi",

// // // //                     sub_heads: [
// // // //                         {
// // // //                             name: "Grade 1-2 ",
// // // //                             classes: [
// // // //                                 { class_name: "Grade 1", students: ["Aarav", "Nisha", "Kiran"] },
// // // //                                 { class_name: "Grade 2", students: ["Sita", "Gita", "Rita"] }
// // // //                             ]
// // // //                         },
// // // //                         {
// // // //                             name: "Grade 3-4 ",
// // // //                             classes: [
// // // //                                 { class_name: "Grade 3", students: ["Hari", "Bishal"] },
// // // //                                 { class_name: "Grade 4", students: ["Manish", "Aisha"] }
// // // //                             ]
// // // //                         }
// // // //                     ]
// // // //                 },

// // // //                 {
// // // //                     name: "Secondary Department",
// // // //                     head: "Mr. Prakash",

// // // //                     sub_heads: [
// // // //                         {
// // // //                             name: "Science Stream Head",
// // // //                             subjects: [
// // // //                                 { subject: "Math", teacher: "Ram Sir" },
// // // //                                 { subject: "Science", teacher: "Sita Miss" }
// // // //                             ]
// // // //                         },
// // // //                         {
// // // //                             name: "Management Stream Head",
// // // //                             subjects: [
// // // //                                 { subject: "Account", teacher: "Kiran Sir" },
// // // //                                 { subject: "Economics", teacher: "Nisha Miss" }
// // // //                             ]
// // // //                         }
// // // //                     ]
// // // //                 }
// // // //             ]
// // // //         },
// // // //         {
// // // //             branch_name: "Bhaktapur College - Secondary & +2",
// // // //             departments: [
// // // //                 {
// // // //                     name: "+2 Science",
// // // //                     head: "Dr. Sharma",

// // // //                     sub_heads: [
// // // //                         {
// // // //                             name: "Physics Head",
// // // //                             teachers: [
// // // //                                 { name: "Rabindra", subject: "Physics" },
// // // //                                 { name: "Bimal", subject: "Lab" }
// // // //                             ]
// // // //                         },
// // // //                         {
// // // //                             name: "Chemistry Head",
// // // //                             teachers: [
// // // //                                 { name: "Suman", subject: "Chemistry" },
// // // //                                 { name: "Deepa", subject: "Lab" }
// // // //                             ]
// // // //                         }
// // // //                     ]
// // // //                 },

// // // //                 {
// // // //                     name: "+2 Management",
// // // //                     head: "Mr. Karki",

// // // //                     sub_heads: [
// // // //                         {
// // // //                             name: "Account Head",
// // // //                             teachers: [
// // // //                                 { name: "Rima", subject: "Account" }
// // // //                             ]
// // // //                         },
// // // //                         {
// // // //                             name: "Business Head",
// // // //                             teachers: [
// // // //                                 { name: "Prabin", subject: "Business Studies" }
// // // //                             ]
// // // //                         }
// // // //                     ]
// // // //                 }
// // // //             ]
// // // //         }
// // // //     ]
// // // // };

// // // // console.log(institution);
// // // /////////////////////////////////////////////////////////////

// // // // let persons = [
// // // //     {
// // // //         first_name: "john",
// // // //         last_name: "Doe",
// // // //         email:"abc@gmail",
// // // //         password:"123"
// // // //     },
// // // //     {
// // // //         first_name: "Rajesh",
// // // //         last_name: "Hamal",
// // // //         email:"def@gmail",
// // // //         password:"456"
// // // //     },
// // // //     {
// // // //         first_name: "John",
// // // //         last_name: "Wick",
// // // //         email:"ijk@gmail",
// // // //         password:"890"
// // // //     },
// // // // ]

// // // // function findUser(email){
// // // //     for(i=0;i<=persons.length-1;i++){
// // // //         if (persons[i].email === email) {
// // // //             return persons[i];
// // // //         }
// // // //     }
// // // //     return "User not found!"
// // // // }
// // // // console.log(findUser("ik@gmail"));

// // // ///////////////////////////////////////////////////////////////

// // // // let persons = [
// // // //     {
// // // //         first_name: "john",
// // // //         last_name: "Doe",
// // // //         email:"abc@gmail",
// // // //         password:"123"
// // // //     },
// // // //     {
// // // //         first_name: "Rajesh",
// // // //         last_name: "Hamal",
// // // //         email:"def@gmail",
// // // //         password:"456"
// // // //     },
// // // //     {
// // // //         first_name: "John",
// // // //         last_name: "Wick",
// // // //         email:"ijk@gmail",
// // // //         password:"890"
// // // //     },
// // // // ]

// // // // function checkEmail(userEmail){
// // // //     let userNotFound=true;
// // // //     for(i=0;i<persons.length;i++){
// // // //         if (persons[i].email === userEmail) {
// // // //             console.log("User found:", persons[i]);
// // // //             userNotFound=false;
// // // //         }
// // // //     }
// // // //     if(userNotFound){
// // // //         console.log("User not found!");
// // // //     }
// // // // }
// // // // checkEmail("ijk@bngmail")

// // // ///////////////////////////////////////////////////////////////

// // // // string


// // // // let name="skillspar"
// // // // console.log(name.split(""))
// // // // let uppercaseName=name.toUpperCase()
// // // // console.log(uppercaseName)
// // // // let lowercaseName=uppercaseName.toLowerCase()
// // // // console.log(lowercaseName)

// // // // //includes
// // // // console.log(name.includes("s"))

// // // // //trim -removes whitespace from both ends of a string

// // // // //concat -joins two or more strings
// // // // let firstName="Abhit"
// // // // let lastName="Shrestha"
// // // // let fullName=firstName.concat(" ",lastName)
// // // // console.log(fullName)


// // // // array

// // // // arrow functions

// // // // // annonymous functions
// // // //     const anonFunc = function(){
// // // //     console.log("Hello from annonymous function");
// // // //     }

// // // //     const arrowFunc = (a, b) => {
// // // //     return a + b;
// // // //     }



// // //     // call the functions
// // //     anonFunc();
// // //     let result = arrowFunc(5, 10);
// // //     console.log("Sum from arrow function is", result);  


// // // let emailtest="john2@gmail,com"
// // // let i=1
// // // persons.forEach(element => {
// // //     console.log(element.email)
// // //     if(element.email===emailtest){
// // //         console.log("user found", element)
// // //     }
// // // });

// // // let persons = [
// // //     {
// // //         first_name: "john",
// // //         last_name: "Doe",
// // //         email:"abc@gmail",
// // //         password:"123"
// // //     },
// // //     {
// // //         first_name: "Rajesh",
// // //         last_name: "Hamal",
// // //         email:"def@gmail",
// // //         password:"456"
// // //     },
// // //     {
// // //         first_name: "John",
// // //         last_name: "Wick",
// // //         email:"ijk@gmail",
// // //         password:"890"
// // //     },
// // // ]
// // // let firstNameArray=[]

// // // persons.forEach((element)=>{
// // //     firstNameArray.push(element.first_name)
// // // })
// // // console.log(firstNameArray)
// // //////////////////////////////////////////////////////////

// // // let friends=[
// // //     "ram","shita","gita"
// // // ]
// // // console.log(friends.length)
// // // //gives the length -3/0,1,2
// // // friends.push("kritika")-
// // // // friends.pop()- last ma add gareko lai pop garne
// // // // friends.shift() - agadi ko lai shift garne
// // // // friends.splice(1,1)- index 1 bata 1 ota remove garne
// // // let index=friends.indexOf("shita")
// // // //friends.splice(index,1)- remove gareko
// // // console.log(friends)
// // // //concat- joins two or more arrays

// // // const moreFriends=["anji","sangita"]
// // // const allFriends=friends.concat(moreFriends)
// // // console.log(allFriends)
// // //////////////////////////////////////////////////////////

// // //DSA

// // //Iterations

// // //Given an array of numbers, use forEach to print each number multiplied by 2.

// // // let numbers = [1, 2, 3, 4, 5];
// // // numbers.forEach((number) => {
// // //     console.log(number * 2);
// // // });

// // //Use forEach to count how many even numbers are in an array.


// // // forEach and Map

// // //Given an array of numbers, use forEach to print each number multiplied by 2.
// // let numbers = [1, 2, 3, 4, 5];
// // numbers.forEach((number) => {
// //     console.log(number * 2);
// // });

// // //Use forEach to count how many even numbers are in an array.
// // let evenNum = 0;
// // numbers.forEach(number => {
// //     if (number % 2 === 0) {
// //         evenNum++;
// //     }
// // });
// // console.log("Number of even numbers:", evenNum);

// // //Use forEach to print only the names longer than 4 characters from an array of names.

// // let names = ["John", "Sita", "Alexander", "Maria", "Bob"];
// // names.forEach(name => {
// //     if (names = 4) {
// //         console.log(name);
// //     }
// // });

// // //Use forEach to find the total sum of prices in an array of product prices.

// // let prices = [100, 250, 50, 400, 150];
// // let totalPrice = 0;
// // prices.forEach(price => {
// //     totalPrice += price;
// // });
// // console.log("Total sum of prices:", totalPrice);

// // //Use forEach to create a new array containing the squares of each number from an original array.

// // // let originalNumbers = [1, 2, 3, 4, 5];
// // // let squaredNumbers = 

// // //Use forEach to create a new array that contains only the first letter of each word.
// // let words = ["apple", "banana", "cat", "dog"];

// // let firstLetters = [];

// // words.forEach(word => {
// //     firstLetters.push(word[0]); 
// // });

// // console.log(firstLetters); 


// // // Use forEach to print all students who scored above 80 from an array of marks.
// // let marks = [75, 85, 90, 60, 95, 70];
// // marks.forEach(mark => {
// //     if (mark > 80) {
// //         console.log(mark);
// //     }
// // });

// // //Use forEach to increase each item’s value by 10% in an array of numbers.

// // let itemValues = [100, 200, 300, 400, 500];
// // itemValues.forEach((value, index, arr) => {
// //     arr[index] = value * 1.1;
// // });
// // console.log(itemValues);

// // //Use forEach to print the index and value of each element in an array.
// // let elements = ["a", "b", "c", "d", "e"];
// // elements.forEach((element, index) => {
// //     console.log("Index:", index, "Value:", element);
// // });

// // //Use forEach to increase each item’s value by 10% in an array of numbers.

// // let itemValues1 = [100, 200, 300, 400, 500];
// // itemValues1.forEach((value, index, arr) => {
// //     arr[index] = value * 1.1;
// // });
// // console.log(itemValues1);


// // // Tasks Using map (9–15)

// // // Given an array of numbers, use map to return a new array with each number squared.
// // let originalNumbers = [1, 2, 3, 4, 5];
// // let squaredNumbers = originalNumbers.map(number => number * number);
// // console.log(squaredNumbers); 

// // // Use map to convert an array of temperatures from Celsius to Fahrenheit.
// // let celsiusTemps = [0, 20, 37, 100];
// // let fahrenheitTemps = celsiusTemps.map(temp => (temp * 9/5) + 32);
// // console.log(fahrenheitTemps);

// // // Use map to return an array of objects with a new property added to each.
// // let students = [
// //     { name: "John", age: 18 },
// //     { name: "Sita", age: 20 },
// //     { name: "Alex", age: 19 }
// // ];
// // let studentsWithGrade = students.map(student => {
// //     return { ...student, grade: "A" };
// // });
// // console.log(studentsWithGrade);

// // //Use map to turn an array of names into an array of uppercase names.
// // let names1 = ["john", "sita", "alex"];
// // let upperCaseNames = names1.map(name => name.toUpperCase());
// // console.log(upperCaseNames);

// // //Use map to convert an array of product prices into prices including 13% VAT.
// // let productPrices = [100, 200, 300];
// // let pricesWithVAT = productPrices.map(price => price * 1.13);
// // console.log(pricesWithVAT);

// // //Use map to return the length of each string in an array of strings.
// // let strings = ["apple", "banana", "cherry"];
// // let stringLengths = strings.map(str => str.length);
// // console.log(stringLengths);


// // //Use map to convert an array of students' marks into “Pass” or “Fail” based on ≥ 40.
// // let studentMarks = [35, 50, 75, 20, 90];
// // let passFail = studentMarks.map(mark => mark >= 40 ? "Pass" : "Fail");
// // console.log(passFail);

// // // map()

// // // Does not change the original array

// // // Returns a new array

// // // Used for transforming data
// // // (ex: lowercase → uppercase, price → price with VAT)

// // // 🔹 push()

// // // Adds new items to the end of an array

// // // Changes the original array

// // // Returns the new length of the array (not the array itself)

// //charAt- returns the character at a specified index in a string


// // //forEach vs map vs push

// // // // forEach()
// // // // Does not return a new array
// // // // Used for performing actions (ex: printing, counting)
// // // foreach is used when we want to perform an action for each element in an array without needing to create a new array from the results. It is ideal for tasks like logging values, updating external variables, or modifying existing data structures.
// // // map is used when we want to transform each element in an array and create a new array with the transformed values. It is ideal for tasks like converting data formats, applying calculations, or extracting specific properties from objects.
// // let numbers = [1, 2, 3, 4, 5];
// // numbers.forEach(number => {
// //     console.log(number * 2); 
// // });

// // // // map()
// // let doubledNumbers = numbers.map(number => number * 2);
// // console.log(doubledNumbers);

// // // // push()
// // let newNumbers = [];
// // numbers.forEach(number => {
// //     newNumbers.push(number * 2);
// // });
// // console.log(newNumbers);

// // let names = ["john", "sita", "alex"];
// // let upperCase = names.map((el)=> {
// //     return el.toUpperCase();
// // });
// // console.log(upperCase);

// //object
// //array
// // -- is array -- array ho ki haina
// // -- new array -- new array banaucha
// // -- length -- length kati cha bhanera dincha
// //boolean
// //string
// //number

// let studentMarks = [35, 50, 75, 20, 90];
// // let passFail = studentMarks.map(mark => mark >= 40 ? "Pass" : "Fail");
// // console.log(passFail);
// // if (passFail.includes("Fail")) {
// //     console.log("Some students have failed.");
// // } else {
// //     console.log("All students have passed.");
// // }
// // return new array of pass marks
// // let passMarks = studentMarks.map(mark => {
// //     if (mark > 40) {
// //         return mark;
// //     } 
// // });
// // console.log(passMarks);

// // forEach vs map vs filter vs find vs reduce

// // reduce- exapmple
// let arr=[1,2,3,4,5]
// let sum=arr.reduce((accumulator,currentValue)=>{
//     return accumulator+currentValue
// },0)
// console.log(sum)

//reduce- to reduce the array to a single value by applying a function to each element and accumulating the result

// //filter- return pachii ko condition lai pass gare pachi ..tyo elements pass garerako matra return garera naya value ma add huncha..

// marks =[35, 50, 75, 20, 90]
// let newmarks=marks.filter((el,index,marks)=>{
//     return el>40    
// })
// console.log(newmarks);

// //recursive function- this is a function that calls itself until it reaches a base condition
// // recursive function to calculate factorial of a number
// function factorial(n) {
//     if (n === 0) {
//         return 1; // base condition
//     } else {
//         return n * factorial(n - 1); // recursive call
//     }
// }

let arr=[1,2,3,4,5,6,7,4,3,2]
const reduceValues=arr.reduce((acum,el)=>{
if(!acum.includes(el)){
    acum.push(el)
}
return acum
},[])


let arr=[1,2,3,4,5,6,7,4,3,2]
acum('${el}'),[(acum,el || 0)=>acum+el,0]
console.log(reduceValues)

//merge the array
let arrays=[1,2,3],[4,5,6],[7,8,9]
const mergedArray=arrays.reduce((acum,el)=>{
    return acum.concat(el)
},[])
console.log(mergedArray)

