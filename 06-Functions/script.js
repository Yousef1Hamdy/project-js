'use strict';

// let bookings = [];

// const  books = function (fillName ,num = 1 ,price = 199){
//     //  ECS5
//     // num = num || 1;
//     // price = price || 199;

//     const booking = {
//         fillName,
//         num,
//         price
//     };

//     console.log(booking);
//     bookings.push(booking);
//     console.log(bookings);
// }

// books('LH123');


// passing argument by value , by refrence

// const flight = 'LH234';
// const yousef = {
//     name : 'Yousef Hamde',
//     passport : 245988980023 ,
// };


// const checkIn = function (filghtNum , passenger) {
//     filghtNum = 'LH999';
//     passenger.name = 'MR.' + passenger.name;

//     passenger.passport == 245988980023 ? alert("Check In") : alert('Wrong ');
// }

// checkIn(flight , yousef);
// console.log(flight);
// console.log(yousef)

// const changepass = function (pass){
//     pass.passport = Math.trunc(Math.random() * 100000000000);
//     console.log(pass.passport)
// }

// changepass(yousef);
// checkIn(flight , yousef);
// console.log(flight);
// console.log(yousef)


// challenge 1

// Your tasks:
// 1. Create a method called 'registerNewAnswer' on the 'poll' object. The
// method does 2 things:
// 1.1. Display a prompt window for the user to input the number of the
// selected option. The prompt should look like this:
// What is your favourite programming language?
// 0: JavaScript
// 1: Python
// 2: Rust
// 3: C++
// (Write option number)
// 1.2. Based on the input number, update the 'answers' array property. For
// example, if the option is 3, increase the value at position 3 of the array by
// 1. Make sure to check if the input is a number and if the number makes
// sense (e.g. answer 52 wouldn't make sense, right?)
// 2. Call this method whenever the user clicks the "Answer poll" button.
// 3. Create a method 'displayResults' which displays the poll results. The
// method takes a string as an input (called 'type'), which can be either 'string'
// or 'array'. If type is 'array', simply display the results array as it is, using
// console.log(). This should be the default option. If type is 'string', display a
// string like "Poll results are 13, 2, 4, 1".
// 4. Run the 'displayResults' method at the end of each
// 'registerNewAnswer' method call.
// 5. Bonus: Use the 'displayResults' method to display the 2 arrays in the test
// data. Use both the 'array' and the 'string' option. Do not put the arrays in the poll
// object! So what should the this keyword look like in this situation?

// Test data for bonus:
// § Data 1: [5, 2, 3]
// § Data 2: [1, 5, 3, 9, 6, 1]

// const poll = {
//     question: "What is your favourite programming language?",
//     options: ["0: JavaScript", "1: Python", "2: Rust", "3:C++"],
//     // This generates [0, 0, 0, 0]. More in the next section!
//     answers: new Array(4).fill(0),

//     registerNewAnswer(){
//         const answer =Number(
//             prompt(
//                 `${this.question} \n ${this.options.join('\n')}
//                 \n (Write option number) `
//             )
//         );
//         console.log(answer)
//         typeof answer === 'number' && answer >=0 && answer < this.answers.length && this.answers[answer]++;

//         this.displayResults();
//         this.displayResults('string');
//     },
//     displayResults(type = 'array'){
//         if (type === 'array'){
//             console.log(this.answers)
//         }else if(type === 'string'){
//             console.log(`Poll results are ${this.answers.join(",")}`);
//         }
//     }
//     };

//     console.log(poll.options.join('\n'))

//     // const num = prompt(`${poll.question} \n ${poll.options.join().replace(',','\n')}`)

//     const reg = poll.registerNewAnswer;


//     document.querySelector(".poll").addEventListener('click',reg.bind(poll));
//     // console.log(poll.answers)

//     // 5 
//     poll.displayResults.call({answers:[5, 2, 3]})
//     poll.displayResults.call({answers:[5, 2, 3]},'string')
//     poll.displayResults.call({answers:[1, 5, 3, 9, 6, 1]})
//     poll.displayResults.call({answers:[1, 5, 3, 9, 6, 1]},'string')



// challenge 2 


(function () {
    const header = document.querySelector('h1');
    header.style.color = 'red';

    document.querySelector("body").addEventListener('click', function (){
        header.style.color = 'blue';
    })
    })();


