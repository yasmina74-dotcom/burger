//  const button = document.getElementById("change")
//  const h1 = document.getElementById("text")
//   h1.style.color = "red"
//  button.addEventListener('click', () =>{


// if (h1.style.color === "red"){
//      h1.style.color ="blue"
// }
// else if (h1.style.color === "green"){
//      h1.style.color = "red"
// }

// else {
//      h1.style.color === "blue"
//      h1.style.color = "green"
// }
//  })






// let numbers = [1, 2, 3];
// numbers.push(4);


// let numbers = [1, 2, 3];
// numbers.pop();

// let numbers = [2, 3];
// numbers.unshift(1);

// let numbers = [1, 2, 3];
// numbers.shift();


// let fruits = ["apple", "banana", "orange"];
// fruits.length;


// let fruits = ["apple", "banana", "orange"];
// fruits.includes("banana");


// let numbers = [10, 20, 30];
// numbers.indexOf(20);


// let names = ["Karim", "Mustafa", "Yasmina"];
// names.join(", ");


// let numbers = [1, 2, 3];
// numbers.reverse();


// let numbers = [1, 2, 3, 4];
// numbers.slice(1, 3);


// let numbers = [1, 2, 3];
// numbers.splice(1, 1);


// let numbers = [1, 2, 3];
// let doubled = numbers.map(n => n * 2);


// let numbers = [1, 2, 3, 4];
// let big = numbers.filter(n => n > 2);


// let numbers = [5, 8, 12];
// numbers.find(n => n > 6);

// let numbers = [1, 2, 3, 4];
// let sum = numbers.reduce((a, b) => a + b, 0);







//   const openModal= document.getElementById("open");
//   const closeModal = document.getElementById("close");
//   const modal = document.getElementById("modal");
// const fon = document.getElementById("body")




//   openModal.onclick = () => {
//     modal.style.display = "block";
//     fon
//   };

//   closeModal.onclick = () => {
//     modal.style.display = "none";
//   };


// setTimeout setInterval



// setTimeout(() => {
//     console.log("Start!")
// }, 5000  )


// setInterval(() => { 
//     console.log("прошло 2 секунды")
// }, 2000)



// setInterval(() => {
//     console.log("прошла 1 секунда");
// }, 500 );


// setInterval(() =>{
//     console.log("Прошла 1 секунда");

// }, 1000)


// setInterval(() =>{
// console.log("")
// count 
// }   )





// let seconds = 0;

// setInterval(() => {
//     seconds++;
//     console.log(seconds);
// }, 1000);









// const days0Week = [
//     'sun', 'mon',
//     'tus', 'wed',
//     'thu', 'fri',
//     'sat'
// ];


// const months = [
//     'JAN', 'FEB', 'MAR',
//     'APR', 'MAY', 'JUN',
//     'JUL', 'AUG', 'SEP',
//     'OCT', 'NOV', 'DEC'
// ];
 
// const $ = (id) => document.getElementById(id);
// const zeroPadding = (num) => String(num).
// padStart(2, '0');



// function clock () {
//     const today = new Date();
//     const h = today.getHours();
//     const m = today.getMinutes();
//     const s = today.getSeconds();
// const ampm = h < 11 ? 'AM': 'PM' ;
// const day = today.getDay();
// const date = today.getDate()
// const month = today.getMonth()
// const year = today.getFullYear()



// $('hours').innerHTML = zeroPadding (h);
// $( 'min').innerHTML = zeroPadding(m);
// $('sec'). innerHTML = zeroPadding(s);
// $('ampm'). innerHTML = ampm;
// $(days0fweek.at (day - 1))
// classList. remove('active');
// $( daysOfWeek [day])
// classList.add('active');
// $('year').innerTML = year
// $( 'month'). innerTML = months [month];
// $('day'). innerHTML = zeroPadding(date);

// }

// setInterval(clock, 400);




// const hrs = document.getElementById("hour") ;
// const min = document.getElementById("min") ;
// const sec = document.getElementById(" sekund") ;
// const data = document.getElementById(" data")
// seInterval(()=>{
// const currentYear = new Date();
// hrs. innerHTML = currentYear. getHours();
// min. innerHTML = currentYear. getMinutes();
// sec. innerHTML = currentYear. geSeconds ();
// data.innerHTML = currentYears.getDate()
// }, 1000) 




// const hrs = document.getElementById("hour");

// const min = document.getElementById("min");

// const sec = document.getElementById("sekund");

// const data = document.getElementById("data")  

// setInterval(()=>{
//     const currentYear = new Date();

//     hrs.innerHTML = currentYear.getHours();
//     min.innerHTML = currentYear.getMinutes();
//     sec.innerHTML = currentYear.getSeconds();
//     data.innerHTML = currentYear.getDate()
// }, 1000)