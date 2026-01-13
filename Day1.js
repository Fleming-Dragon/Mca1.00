

// int age 
// String name


var name = "Ved"

let age = 45

const BirthCity = "Nashik";


name = "Dev"

age = 23

// BirthCity = "Pune"

console.log(typeof age)


// +-/* mod

// && || !

// = += 

// > < >= <= == != ===

let num = 18
let num2 = "18"


console.log(num == num2)

console.log(num === num2)

// 0 null undefined

if(num==num2)
{
    console.log("Both Numbers are Equal")
}
else if(num!=num2)
{
    console.log("Not equal")
}
else{

}


// using nested if else largest number


let day = 2

switch(day)
{
    case 1 : console.log("Monday")
    break;

    case 2 : console.log("Tuesday")
    break;

    case 3 : console.log("Wednesday")
    break;

    case 4 : console.log("Thursday")
    break;

    default : console.log("Invalid")
    break;
}

for(let i = 0 ; i< 5 ;i++)
{
    // console.log(i)
}

let i = 6
while(i<5)
{
    console.log(i)
    i++
}

i=5
do{
    console.log(i)
    i++
}while(i<5)




    function Hello()
    {
        console.log("Hello World")
    }


Hello()


function add(a,b)
{
    console.log(a+b)
}


add(5,10)


let arr = [1,2,3,4]

console.log(arr[2])
console.log(arr)


arr.push("Num")

console.log(arr)

arr.pop()

console.log(arr)

arr.unshift(0)

console.log(arr)

arr.shift()
console.log(arr)



let Student = 
{
    Name : "Ved",
    Age : 23,
    Male : true

}

console.log(Student.Name)

// console.log(Student[Name])


let new = "var"