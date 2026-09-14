const p = {
  nm: "hassan",
  age: 26,
  greet(a1: number) {
    console.log(`${this.nm}, your age is ${this.age} years now. -> ${a1}`);
  },
  greet2: () => {
    console.log(`${this.nm} -- ${this.age}`);
  },
};

p.greet();
p.greet2();

// const gt2 = p.greet;
// gt2();

this.nm = "Anwar";
var age = "22__W";
const k = p.greet;
k.apply({ nm: "Annu(apply)", age: 23 }, [21]);
p.greet2.apply({ nm: "Annu", age: 23 });

// === Function extraction
const fn = p.greet;
fn.call({ nm: "Akshat", age: 25 }, 34534534);

const fn2 = p.greet.bind({ nm: "Ram", age: 21 }, 999999);
fn2();

// Normal function examples

function doGreet(day: "MON" | "WED" | "FRI") {
  console.log(`Hi ${this.nm}, you were absent to class on ${day}`);
}

doGreet.call({ nm: "Hassan" }, "MON");
doGreet.apply({ nm: "Akshat" }, ["WED"]);
doGreet.bind({ nm: "Zoharika" })("FRI");
