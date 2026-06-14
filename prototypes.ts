function User(name) {
  this.name = name;
}

console.log(User.prototype);

User.prototype.sayHi = function () {
  console.log("Hi " + this.name + "....");
};

const u1 = new User("HASSAN");
u1.sayHi();
console.log(User.prototype);
