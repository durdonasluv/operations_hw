// 1-task
// let a = Number(prompt("First number:"))
// let b = Number(prompt("Second number:"))
// let c = Number(prompt("Third number:"))

// if (a>b && b>c){
//     console.log(`${b} is medium`)
// } else if (b>a && a>c){
//     console.log(`${a} is medium`)
// } else {
//     console.log(`${c} is medium`)
// }

// 2-task; Equilateral or Isosceles or Scalene
// let a = Number(prompt("side a:"))
// let b = Number(prompt("side b:"))
// let c = Number(prompt("side c:"))

// if (a+b>c && a+c>b && b+c>a){
//     if (a === b || b === c || a === c){
//         alert("Isosceles Triangle")
//     } else if (a === b && a === c && b === c){
//         alert("Equilateral Triangle")
//     } else {
//         alert("Scalene Triangle")
//     }
// } else {
//     alert("Invalid Triangle Side Values")
// }

// 3-task 
// let a = Number(prompt("Coeff a:"))
// let b = Number(prompt("Coeff b:"))
// let c = Number(prompt("Coeff c:"))

// let D = b * b - 4 * a * c

// if (D>0) {
//     alert("2 roots")
// } else if (D === 0) {
//     alert("Only one root")
// } else {
//     alert("No roots")
// }

// 4-task
// let x = Number(prompt("x = "))
// let y = Number(prompt("y = "))

// if (x>0 && y>0) {
//     alert("I-Quarter")
// } else if (x<0 && y>0) {
//     alert("II-Quarter")
// } else if (x<0 && y<0) {
//     alert("III-Quarter")
// } else if (x>0 && y<0) {
//     alert("IV-Quarter")
// } else if (x === 0) {
//     alert("y-axis")
// } else if (y === 0) {
//     alert("x-axis")
// } else {
//     alert("Center point")
// }

// 5-task
// let year = Number(prompt("Year:"))

// if ((!(year % 4) && year%100) || !(year%400)) {
//     alert("congrats, it is a leap year")
// } else {
//     alert("Not a leap year")
// }

// 6-task
// let user_kWh = Number(prompt("KWh:"))
// let total = 0

// if (user_kWh<=100) {
//     total = 100 * 450
// } else if (user_kWh>100 && user_kWh<=200) {
//     total = 100 * 450 + 600 * (user_kWh - 100) 
// } else {
//     total = 100 * 450 + 100 * 600 + (user_kWh - 200) * 800
// }

// console.log(total)

// 7-task
// let salary = Number(prompt("Salary:"))
// let total = 0

// if (salary<=3000000) {
//     total = salary
// } else if (salary>3000000 && salary<=7000000) {
//     total = salary * 0.88
// } else {
//     total = salary * 0.82
// }

// console.log(total)

// 8-task
// let amount = 180000
// let distance = 9
// let service_fee = 0

// if (amount >= 200000) {
//     total = amount
// } else {
//     if (distance<=5) {
//         service_fee = 10000
//     } else if (distance>5 && distance<=15) {
//         service_fee = 20000
//     } else {
//         service_fee = 20000 + (distance - 15) * 1500
//     }
// }

// console.log(service_fee)

// 9-task
// let weight = Number(prompt("Weight:"))
// let height = Number(prompt("Height:"))

// BMI = weight / (height * height)
// let result = ""

// if (BMI<18.5) {
//     console.log("thinness")
// } else if (BMI>= 18.5 && BMI<25) {
//     console.log("Normal weight")
// } else if (BMI>=25 && BMI < 30) {
//     console.log("Overweight")
// } else {
//     console.log("Obesity")
// }

// 10-task
// let hours = 14
// let total = 0

// if (hours>1 && hours<=3) {
//     total = (hours - 1) * 5000
// } else if (hours>3) {
//     total = 2 * 5000 + (hours - 3) * 8000
// }

// if (hours >= 10) {
//     total = total * 0.90
// }

// console.log(total)


