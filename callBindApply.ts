const P = {
  name: "hassan",
  age: 26,
  greet() {
    console.log(`Hi ${this.name}, you are ${this.age} years old now. -->`);
  },
};

const P2 = {
  age: 90000,
  details() {
    setTimeout(() => {
      console.log(this.age);
    }, 100);
  },
};

P2.details();

setTimeout(() => {
  P.greet.apply({ name: "ANNU", age: P.age });
}, 500);

let greet2 = function (suffix: string) {
  console.log(
    `Hi ${this.name}, you are ${this.age} years old now. --> ${suffix}`,
  );
};

greet2.apply({ name: "HASSAN", age: 26 }, ["QQQ"]);
greet2.call({ name: "HASSAN", age: 26 }, "###");

// person.greet("*");

const person2 = {
  name: "anwar",
  age: 23,
};

P.greet.call(person2, "#");
greet2.call(person2, "sdfsd");
greet2.apply(person2, ["Fuck off bro..."]);
const myGreet = greet2.bind(P, "IUEGHFUIWUIFEW");
myGreet();

console.log("------");
let name2 = "sadfs";
let age = 234;
const fn = P.greet;
fn("werwe");
