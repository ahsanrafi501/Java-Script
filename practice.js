// x =5;
// y = 6;
// console.log(x+y)

// let x;
// console.log(typeof(x))
// console.log(typeof(NaN))

// let x, y;
// x = 4;
// y = '4';

// if (x !== y){
//     console.log(true)
// }
// else{
//     console.log(false)
// }


// let x = 4 * 5 / 2
// console.log(x)


// const person = {
//     name: "Rafi",
//     id: 1021,
//     cg: 3.60
// }

// console.log(person)
// console.log(person.name)
// console.log(person['id'])
// let cgpa = person.cg
// console.log(cgpa)

// const person = {
//     name: "Ahsan Habib",
//     Id: 1021,
//     age: 22
// }

// let text = '';
// for(let x in person){
//     text += person[x] + " ";
//     console.log(x)
// }

// console.log(text)

// const arr = Object.values(person)


// const obj1 = {name: "Ahsan"}
// const obj2 = {name: "Ahsan"}

// console.log(obj1.name === obj2.name)

// x = 5 + NaN
// console.log(x)


// const arr = ['Fruits', 'Vegetable', 'Meet']

// arr1 = arr.toString()
// console.log(arr1)
// console.log(arr)
// console.log(typeof(arr))
// console.log(arr.sort())

// const arr2 = []
// console.log(typeof (arr2))
// console.log(Array.isArray(arr))
// console.log(Array.isArray(arr2))
// console.log(Array.isArray(arr1))

// console.log(arr1 instanceof Array)


// const b = new Date()
// console.log(b)

// let a = -(5.4);
// console.log(Math.floor(a))

// let b = 45.65;
// console.log(Math.trunc(b))

// const arr1 = [1, 2, 3]
// const arr2 =[1, 2 , 3]

// console.log(arr1 === arr2)

// age = 18.2;

// let isvotabe = (age >= 18) ? "votable" : "Too young to Vote";
// console.log(isvotabe)


// const x = 2;
// switch (0 < x){
//     case true:
//         console.log('x = '+ x);
//         break;

//     case x===2:
//         console.log('x = '+ x);
//         break;
    
    
//     default:
//         console.log("this is default");
// }


// switch (new Date().getDay()){
//     case 0:
//         console.log("Sunday");
//         break;
    
//     case 1:
//         console.log("Monday");
//         break;
    
//     case 2:
//         console.log("Tuesday");
//         break;

//     case 3:
//         console.log("Wednesday");
//         break;
    
//     case 4:
//         console.log("Thursday");
//         break;
    
//     case 5:
//         console.log("Friday")
//         break;
    
//     case 6:
//         console.log("Saturday");
//         break;
    
//     default:
//         console.log("Wrong Number");
// }


// switch (6) {
//   case 4:
//   case 5:
//     text = "Soon it is Weekend";
//     break;
//   case 0:
//   case 6:
//     text = "It is Weekend";
//     break;
//   default:
//     text = "Looking forward to the Weekend";
// }

// console.log(text)



// const person = {fname:"John", lname:"Doe", age:25};

// let text = '';

// for (let x in person){
//     text += " " + person[x];
// }

// console.log(text)


// const arr = [45, 33, 32, 21, 24]

// let text = '';

// arr.forEach(myFunction);

// function myFunction(value){
//     text += " " + value;
// }

// console.log(text);

// let i = 0;

// while(i <=10){
//     console.log(i + " " + "Love you");
//     i++;
// }


// do {
//     console.log(i + " "+ "Love You");
//     i++;
// }
// while(i <= 10)



// for(let i = 0; i <= 10; i++){
//     for(let j = 0; j <= 10; j++){
//         if(j === 1){
//             break;
//         }
//         console.log(`i = ${i}, j = ${j}`);
//     }
// }


// loop:
// for (let i = 0; i <= 10; i++){
//     for(let j = 0; j <= 10; j++){
//         if(j === 1){
//             break loop;
//         }
//         console.log(`i = ${i}, j = ${j}`);
//     }
// }



// const numbers = new Set([1, 2, 4, 5, 6, 7, 8])

// console.log(numbers.size)

// numbers.add(3)
// numbers.add(2)

// numbers.forEach(print);

// function print(value){
//     console.log(value)
// }


// const numbers = new Set(['Banana', 'Orange', 'PineApple', 'Watermelon'])

// let text = ""

// for(let x of numbers){
//     text += " " + x;
// }

// console.log(text)


// const maps = new Map()

// maps.set(['Alu', 25], ['Bangi', 40])
// console.log(maps)

// const arr1 = [1]
// const arr2 = [1]

// console.log(arr1[0] == arr2[0])


// const obj = {
//     'name': 1
// }

// const obje = {
//     'name' : 1
// } 


// console.log(obj['name'] == obje['name'])


// const obj = {};
// console.log(obj.toString);

// let str1 = 'I am Rafi'

// let str = str1.split(' ');

// let reverse = '';

// str.forEach(func);

// function func(value){
//     reverse += " "+ value.reverse();
// }

// console.log(reverse)

function createIterator(array){
    let index = 0;

    return{
        next: function (){
            if(index < array.length){
                return { value: array[index++], done:false };
            }

                else{
                    return {
                        done: true
                    };
                }
            }
        }
    }


    const myData = ['Apple', 'Banana', 'Mango'];
    const it = createIterator(myData)

    console.log(it.next())
    console.log(it.next())
    console.log(it.next())
    console.log(it.next())