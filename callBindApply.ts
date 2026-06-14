const p = {
  nm: "hassan",
  age: 26,
  greet() {
    console.log(`${this.nm}, your age is ${this.age} years now.`);
  },
  greet2: () => {
    console.log(`${this.nm} -- ${this.age}`);
  },
};

p.greet();
p.greet2();

this.nm = "Anwar";
var age = 23;
p.greet.apply({ nm: "Annu", age: 23 });
p.greet2.apply({ nm: "Annu", age: 23 });

// === Function extraction
const fn = p.greet;
fn.call({ nm: "Akshat", age: 25 });

const fn2 = p.greet.bind({ nm: "Ram", age: 21 });
fn2();

// Normal function examples

function doGreet(day: "MON" | "WED" | "FRI") {
  console.log(`Hi ${this.nm}, you were absent to class on ${day}`);
}

doGreet.call({ nm: "Hassan" }, "MON");
doGreet.apply({ nm: "Akshat" }, ["WED"]);
doGreet.bind({ nm: "Zoharika" })("FRI");
