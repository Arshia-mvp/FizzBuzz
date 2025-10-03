alert('سلام');

let userName = prompt('اسمت چیه ؟');

alert('سلام ' + userName);

let userNumber = Number(prompt(userName + ' عددی که میخای بفهمی بر 3 بخش پذیر است یا بر 5 اینجا وارد کن '));

function fizzBuzz (userNumber) {
    if (userNumber % 3 == 0 && userNumber % 5 == 0) {
        console.log('عدد وارد شده بخش پذیر بر 3 و 5 : FizzBuzz');
    }
    
    else if (userNumber % 3 == 0) {
        console.log('عدد وارد شده بخش پذیر بر 3 : Buzz');
    }

    else if (userNumber % 5 == 0) {
        console.log('عدد وارد شده بخش پذیر بر 5 : Fizz');
    }

    else {
        console.log('عملیات انجام شده متاسفانه ناموفق');
    }
}

fizzBuzz(userNumber);



// alert('سلام');

// let userName = prompt('اسمت چیه ؟');

// alert('سلام ' + userName);

// let userNumber = Number(prompt(userName + ' عددی که میخای بفهمی بر 3 بخش پذیر است یا بر 5 اینجا وارد کن '));

// function fizzBuzz (userNumber) {
//     switch (true) {
//         case (userNumber % 3 == 0 && userNumber % 5 == 0) :
//             console.log('عدد وارد شده بخش پذیر بر 3 و 5 : FizzBuzz');
//         break;
        
//         case (userNumber % 3 == 0) :
//             console.log('عدد وارد شده بخش پذیر بر 3 : Buzz');
//         break;

//         case (userNumber % 5 == 0) :
//             console.log('عدد وارد شده بخش پذیر بر 5 : Fizz');
//         break;

//         default :
//             console.log('عملیات انجام شده متاسفانه ناموفق');
//         break;
//     }
// }

// fizzBuzz(userNumber);