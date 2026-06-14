setTimeout(() => {
  console.log("A");

  Promise.resolve().then(() => {
    console.log("micro-A");
  });

  Promise.resolve().then(() => console.log("micro-2"));
});

console.log("Callstack exec");

setTimeout(() => {
  console.log("B");
});

setTimeout(() => console.log(2));

Promise.resolve().then(() => {
  console.log(3);
});

Promise.resolve().then(() => {
  setTimeout(() => console.log(4));
});

Promise.resolve().then(() => {
  console.log(5);
});

console.log(6);
