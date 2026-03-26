'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

// Data
const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
};

const accounts = [account1, account2, account3, account4];

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

let movementElements = '';
const displayMovements = function (movements, sort = false) {
  containerMovements.innerHTML = ' ';
  const movs = sort ? movements.slice().sort((a, b) => a - b) : movements;
  movs.forEach((value, index) => {
    let dpo = value > 0 ? 'deposit' : 'withdrawal';
    let html = `
        <div class="movements__row">
          <div class="movements__type movements__type--${dpo}">${index + 1} ${dpo}</div>
          <div class="movements__value">${value}€</div>
        </div>
      `;
    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};

const createUserName = function (accs) {

  accs.forEach(function (acc) {
    acc.username = acc
      .owner
      .toLowerCase()
      .split(' ')
      .map(name => name[0])
      .join('');

    // return acc.userName;
  });

}

createUserName(accounts);

const updateUI = function (acc) {
  // display movements
  displayMovements(acc.movements);
  // display balance
  calcDisplayBalance(acc)
  // display summary
  calcDisplaySummary(acc);
}

const calcDisplayBalance = function (acc) {

  acc.balance = acc.movements.reduce((acc, cur) => {
    return acc + cur;
  }, 0)
  // console.log(balance);
  labelBalance.innerHTML = `${acc.balance} €`;
}

const calcDisplaySummary = function (acc) {
  // console.log(acc)
  const incomes = acc.movements.filter(mov => mov > 0)
    .reduce((acc, cur) => acc + cur, 0);
  labelSumIn.textContent = `${incomes} €`;

  const Out = acc.movements.filter(mov => mov < 0)
    .reduce((acc, cur) => acc + cur, 0);
  labelSumOut.textContent = `${Math.abs(Out)} €`;

  const interest = acc.movements.filter(mov => mov > 0)
    .map((int) => int * acc.interestRate / 100)
    .filter(it => it >= 1)
    .reduce((acc, cur) => acc + cur, 0);
  labelSumInterest.textContent = `${interest} €`;
}


let currentAccount;
btnLogin.addEventListener('click', function (e) {
  e.preventDefault();
  // current account
  currentAccount = accounts.find(mov => mov.username === inputLoginUsername.value);

  // check pin
  if (currentAccount?.pin === Number(inputLoginPin.value)) {

    // display ui containerApp
    containerApp.style.opacity = 1;

    // empty input
    inputLoginUsername.value = inputLoginPin.value = '';
    inputLoginPin.blur();
    // display ui wellcom massage
    labelWelcome.textContent = `Welcome again ${currentAccount.owner.split(' ')[0]}`;

    updateUI(currentAccount);
  }


});

btnTransfer.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = Number(inputTransferAmount.value);
  const receiverAcc = accounts.find(acc => acc.username === inputTransferTo.value);
  // check if user exist
  if (receiverAcc && currentAccount) {
    // check if amount is valid
    if (amount > 0 && amount < currentAccount.balance) {
      // check if receiver is the same user
      if (receiverAcc?.username !== currentAccount.username) {
        // transfer
        currentAccount.movements.push(-amount);
        receiverAcc.movements.push(amount);
        // update display
        updateUI(currentAccount)
        // clear input
        inputTransferAmount.value = inputTransferTo.value = '';
      }
    }
  }
});

btnLoan.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = Number(inputLoanAmount.value);
  if (currentAccount && amount > 0 && currentAccount.movements.some(mov => mov >= amount * 0.1)) {
    currentAccount.movements.push(amount)
    updateUI(currentAccount);
  }
})

btnClose.addEventListener('click', function (e) {
  e.preventDefault();
  const user = inputCloseUsername.value;
  const inputPin = Number(inputClosePin.value);
  // check the account
  if (currentAccount.username === user && currentAccount.pin === inputPin) {
    const index = accounts.findIndex(acc => acc.username === user);
    console.log(index)
    if (index !== -1) {
      accounts.splice(index, 1);
      containerApp.style.opacity = 0;
    }
  }
  inputCloseUsername.value = inputClosePin.value = '';

});


// sort
let sorts = false;
btnSort.addEventListener('click', function (e) {
  e.preventDefault();
  displayMovements(currentAccount.movements, !sorts);
  sorts = !sorts;
})

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES

const currencies = new Map([
  ['USD', 'United States dollar'],
  ['EUR', 'Euro'],
  ['GBP', 'Pound sterling'],
]);

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

/////////////////////////////////////////////////


// filter

// const deposit = movements.filter( mov =>
//   mov > 0
// )
// console.log(deposit)

// const dp = [];

// for (const i of movements) if(i > 0) dp.push(i);
// console.log(dp);

// const withdrawal = movements.filter( mov =>
//   mov < 0
// )
// console.log(withdrawal);

// const wd =[];
// for (const i of movements) if(i < 0) wd.push(i);
// console.log(wd);


// console.log(movements.slice())