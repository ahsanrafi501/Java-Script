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
