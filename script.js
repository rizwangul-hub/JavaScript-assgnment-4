//Assignment : 4 JavaScript
//Submitted By : Rizwan Ullah

//Logical Operators
// Step 1: Logical And (&&)
let age =30;
let feePaid=true;
let exam= (age>=18 && feePaid==true);
    console.log(exam);  //true  //Allowed

// ............................................................................................

// Step 2: Logical OR (||)
let email=true;
let phone=false;
let login = (email==true || phone==true);
    console.log(login); //true //You succesfully log in 

// ............................................................................................

// Step 3: Logical NOT (!)
let isblock=false;
let isAllowed = (isblock != true);
    console.log(isAllowed); //true // You can access


// ............................................................................................

// Step 4: Combination of Logical Operators
let isLoggedIn=true;
let isPremium=false;
let hasCoupon=true;
let specialDiscount = (isLoggedIn==true && (isPremium==true || hasCoupon==true));
    console.log(specialDiscount); // You can get special discount //true

// ............................................................................................
// // Step 5: Practice Task
// Before the change    
let userage =20;
let male =true;   

let canAccess = (userage >= 18 && male == true);
    console.log(canAccess); // You can access //true

//After the change
userage =20;
male =false;   

 canAccess = (userage >= 18 && male == true);
    console.log(canAccess); // result are change with value change //false


//......................................................................................................

// END OF ASSIGNMENT 4