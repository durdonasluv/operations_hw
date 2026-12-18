// 1-part
// 1-task
// let a = 5;
// let b = 10;
// if (a > 3 && b < 5) {
//   console.log("A");
// } else {
//   console.log("B");
// } -> output is B, 'cause 10<5 is false and && is strict

// 2-task
// let x = 7;
// if (x > 5 || x < 0) {
//   console.log("1");
// }
// if (!(x > 5)) {
//   console.log("2");
// } else {
//   console.log("3");
// }
// output is 1 and 3. || is flexible and 7>5 gets approved.
// there are two separate conditions - 2 ifs. so there are 2-lined output
// if not true 7>5, but it is true here, so 3 is output here

// 3-task; temp = 25, temp = 15, temp = -3
// if (temp < 0) {
//   console.log("Muz");
// } else if (temp < 15) {
//   console.log("Sovuq");
// } else if (temp < 30) {
//   console.log("Iliq");
// } else {
//   console.log("Issiq");
// }
// temp = 25, output is 'Iliq'
// temp = 15, output is 'Iliq'
// temp = -3, output is 'Muz'

// 4-task
// console.log(!true || false && true); -> false || false 
// console.log(10 >= 10 && 5 !== "5"); -> true && true (!== checks both type and value, but != does not)
// console.log(!(3 > 2) || (4 < 1 || 2 === 2)); -> false || (false || true) -> false || true -> true

// 2-part
// 5-task
// let number = Number(prompt("Number:"))
// if (number === 0) {
//     console.log("Zero")
// } else if (number>0) {
//     console.log("Positive number")
// } else {
//     console.log("Negative number")
// }

// 6-task
// let score = Number(prompt("Score"))

// if (score>100 || score<0) {
//     console.log("Invalid score")
// } else if (score>=90) {
//     console.log("A")
// } else if (score>=80 && score<90) {
//     console.log("B")
// } else if (score>=70 && score<80) {
//     console.log("C")
// } else if (score>=60 && score<70) {
//     console.log("D")
// } else {
//     console.log("F")
// }

// 7-task
// let age = Number(prompt("Age:"))
// let hasTicket = confirm("Do you have ticket?")

// if (age >= 16 && hasTicket){
//     console.log("Welcome")
// } else if (!(age>=16) && !(hasTicket)){
//     console.log("No ticket and not old enough. Get out")
// } else if (!(age>=16)) {
//     console.log("Not old enough")
// } else {
//     console.log("You need ticket")
// }

// 8-task
// let day = prompt("Week day name (Mon/Tue/wed/Thurs/Fri/Sat/Sun):")
// let isHoliday = confirm("Is it holiday")

// if (day === "saturday" || day === "sunday" || isHoliday) {
//     console.log("Today is day off")
// } else {
//     console.log("Work day")
// }

// 9-task
// let username = prompt("Username:")
// let password = prompt("Password:")

// if (password.length >= 8 && password !== username && password !== "12345678") {
//     console.log("Password approved")
// } else {
//     console.log("Weak password")
// }

// 3-part
// 10-task
// let score = 95;
// if (score >= 70) {
//   console.log("C");
// } else if (score >= 80) {
//   console.log("B");
// } else if (score >= 90) {
//   console.log("A");
// }

// corrected ver:
// let score = 71;
// if (score >= 90) {
//   console.log("A");
// } else if (score >= 80) {
//   console.log("B");
// } else if (score >= 70) {
//   console.log("C");
// }

// 11-task
// let age = 20;
// let hasLicense = true

// if (age >= 18 || hasLicense = true) {
//   console.log("Haydash mumkin");
// } else {
//   console.log("Haydash mumkin emas");
// }

// corrected ver:
// if (age >= 18 && hasLicense) {
//   console.log("Haydash mumkin");
// } else {
//   console.log("Haydash mumkin emas");
// }


