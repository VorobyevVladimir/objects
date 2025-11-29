//task01

function createUser(name, age, email){

    const obj = {
        nameObj: name,
        ageObj: age,
        email: email,
        introduce(){
            return `Меня зовут ${name}, мне ${age} лет`
        },
        updateEmail(newEmail){
            this.email = newEmail;
            return this.email;
        }

    }

    return obj;
}

console.log(createUser("Ivan", 20, "ivan@gmail.com"))
console.log(createUser("Ivan", 20, "ivan@gmail.com").introduce())
console.log(createUser("Ivan", 20, "ivan@gmail.com").updateEmail("ivan20@gmail.com"))

//task02

const car = {
    brand: "ford",
    model: "focus",
    year: 2025
}

function addCarMethods(carObj){
    carObj.getAge = function() {
        return  carObj.year
    }
    carObj.getInfo = function() {
        return  `Это ${carObj.brand} ${carObj.model}, ${carObj.year} года`
    }
}

addCarMethods(car)
console.log(car.getAge())
console.log(car.getInfo())

//task03

const obj1 = {
    name: "Ivan",
    age: 18
}
const obj2 = {
    name: "Dima",
    age: 16
}
const obj3 = {
    name: "Sasha",
    age: 20
}

function processUsers(usersArray) {
  const usersTotal= usersArray.length;
  let names = [];
  let adults = [];

  for (let i  = 0; i  < usersTotal; i++) {
    names.push(usersArray[i].name);
  }
  for (let j  = 0; j  < usersTotal; j++) {
    if(usersArray[j].age >= 18){
    adults.push(usersArray[j]);
    }
  }

  console.log(names);
  console.log(adults);
  return  usersTotal
}

console.log(processUsers([obj1, obj2, obj3]))

//task04

const objA = {
    name: "Ivan",
    phone: 2919731
}
const objB = {
    name: "Dima",
    age: 16
}

function mergeObjects(obj1, obj2) {
    let res = {}
  res = {...obj1, ...obj2};
  return res;
}

console.log(mergeObjects(objA, objB))

//task05

const product = {
    name: "car1",
    price: 20000,
    category: "cars"
}
const product2 = {
    name: "car2",
    price: 25000,
    category: "cars"
}

const product3 = {
    name: "grass",
    price: 150,
    category: "nature"
}

const product4 = {
    name: "tree",
    price: 500,
    category: "nature"
}

function ilterByCategory(products, category){
    reuslt = [];
    for(let i = 0; i < products.length;i++){
        if(products[i].category === category){
            reuslt.push(products[i]);
        }
    }
    return reuslt
}

console.log(ilterByCategory([product, product2 ,product3, product4], "cars"))

//task06

const objUpdate = {
    property: 123
}

function updateObjectProperty(obj, property, value) {
  obj[property] = value;
  return obj;
}

console.log(updateObjectProperty(objUpdate, "property", 100))

//task07

const student1 = {
    name: "Алексей",
    grade: 9,
    subject: "математика"
}
const student2 = {
    name: "Никита",
    grade: 3,
    subject: "химия"
}
const student3 = {
    name: "Иван",
    grade: 7,
    subject: "физика"
}

function findStudentByName(students, name){

    let res = {};
    
    for (let i = 0; i < students.length; i++) {
        if (students[i].name === name) {
            res =students[i];
        }
    }
    return res;
}

console.log(findStudentByName([student1, student2, student3],"Иван"))

//task08

const objStat= {
    number: 1,
    grade: 9,
    subject: "a",
    action(){}
}

function getObjectStats(obj){
  let hasMethods = false;
  const count = Object.getOwnPropertyNames(obj);
  const list = Object.keys(obj);
  const methods = list.filter(property => typeof obj[property] === 'function');
  if(methods.length > 0){
    hasMethods = true;
  }

  return {
    propertiesCount: count.length,
    propertiesList: list,
    hasMethods: hasMethods
  };
}

console.log(getObjectStats(objStat))

//task09

const objConvert = {
    name: "John",
    age: 25,
}

function convertObjectToArray(obj) {
    return Object.entries(obj);
}

console.log(convertObjectToArray(objConvert))


//task10

const company = {
  hr: { employees: 5, manager: "Anna" },
  it: { employees: 8, manager: "Alex" }
}

function getDepartmentInfo(company, departmentName) {
    return `В отделе ${company[departmentName].employees} работников и их менеджер ${company[departmentName].manager}`;
}

console.log(getDepartmentInfo(company, "it"));