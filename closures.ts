// A closure happens when a function remembers variables from its lexical scope even after the outer function has finished execution.
function outer() {
  let count = 0;

  return function inner() {
    count++;
    console.log(count);
  };
}

function createBankAccount() {
  let balance = 0;

  return {
    deposit(amount: number) {
      balance += amount;
    },

    getBalance() {
      return balance;
    },
  };
}

const account1 = createBankAccount();
const account2 = createBankAccount();

account1.deposit(300);
account2.deposit(50);
console.log(
  "balances in both accounts:",
  account1.getBalance(),
  account2.getBalance(),
);

const myFn = outer();
myFn();
myFn();
console.log("----");
outer()();

console.log("# Loop bugs");
for (let i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(`i - ${i}`);
  }, 100);
}

function myFn12() {
  let counter = 0;
  return {
    increment() {
      counter++;
    },
    decrement() {
      counter--;
    },
    read() {
      return counter;
    },
  };
}

const myCounter = myFn12();
myCounter.increment();
myCounter.increment();
console.log("My magic counter:", myCounter.read());
