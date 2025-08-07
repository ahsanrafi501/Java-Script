/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here

var areaForOne = area / 2;

console.log(areaForOne);



/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here

if(money >= 25000){
    console.log("Laptop")
}

else if(money >= 10000){
    console.log("Cycle")
}

else{
    console.log("Chocolate ")
}




/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here

for(var i = 1; i <=lastDay; i++) {

    if(i % 3 === 0) {
        console.log(i + " - medicine");
    }

    else{
        console.log(i + " - rest");
    }
}






/** Problem 04 - (Delete / Store) */
var fileName= "#Data.jpg";
//write your code here

var pdf = fileName.endsWith(".pdf")
var docx = fileName.endsWith(".docx")
var special = fileName.startsWith("#")

if((pdf === true) || (docx === true) || (special === true)){
    console.log("Store")
}

else{
    console.log("Delete")
}





/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here


var email = student.name + student.roll + '.' + student.department + '@ph.ac.bd';

console.log(email);





/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here

var currentSalary = startingSalary * ((1 + 0.05) ** experience);

console.log(currentSalary.toFixed(2));