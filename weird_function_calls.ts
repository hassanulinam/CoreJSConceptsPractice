const x = 12;

function myFn(f = () => x) {
  const x = 10;
  console.log(f());
}

myFn();
myFn();

if (true) {
  const x = 2;
  console.log(x);
}
