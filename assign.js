student = {
    name: "zahraaa",
    age: 18,
    major: "Computer application",
    grade: "a"
};

console.log(student);
//q2
 car = {
    brand: "marcedes",
    model: "G-class",
    color: "black",
    year: 2025
};

console.log(car.brand);
console.log(car.model);
//q3
 book = {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    pages: 180,
    genre: "Fiction"
};

console.log(book["title"]);
console.log(book["author"]);
//q4
customer = {
    name: "Hodan",
    phone: "0612345678",
    city: "Mogadishu"
};

customer["city"] = "Hargeisa";

console.log(customer);
//q5
 student = {
    name: "Ali",
    age: 20,
    major: "Computer Science",
    grade: "B"
};

student.age = 21;
student.grade = "A";

console.log(student);
//q6
student = {
    name: "Amina",
    major: "Data Science"
};

student.nationality = "Somali";
student["phoneNumber"] = "0615555555";

console.log(student);
//q7
 student = {
    name: "Ahmed",
    age: 22,
    major: "Information Technology",

    greet: function() {
        console.log("Hello, my name is " + this.name);
    }
};

student.greet();
//q8
 bankAccount = {
    holderName: "Mohamed",
    balance: 2500,

    showBalance: function() {
        console.log(this.holderName);
        console.log(this.balance);
    }
};

bankAccount.showBalance();
//q9
 producct = {
    name: "Laptop",
    price: 750,
    quantity: 10,

    calculateTotal: function() {
        return this.price * this.quantity;
    }
};

console.log(product.calculateTotal());
//q10
employee = {
    name: "Fatima",
    position: "Developer",
    department: "IT",
    salary: 900
};

for (let key in employee) {
    console.log(key, employee[key]);
}
//q11
student = {
    name: "Hassan",
    age: 21,
    major: "Computer Science",
    grade: "A"
};

console.log(Object.keys(student));
//q12
studentt = {
    name: "Maryan",
    age: 20,
    major: "Data Science",
    grade: "B"
};

console.log(Object.values(student));
//q13
productt = {
    name: "Phone",
    price: 350,
    category: "Electronics",
    stock: 20
};

console.log(Object.entries(product));
//q14
sstudent = {
    name: "Ahmed",
    age: 21,
    major: "Computer Science",
    courses: ["JavaScript", "Python", "SQL"]
};

console.log(student.name);
console.log(student.courses);
//q15
employeee = {
    name: "Hodan",
    position: "Data Analyst",
    skills: ["Python", "SQL", "Excel", "Power BI"]
};

console.log(employee.name);
console.log(employee.skills);
//q16
restaurant = {
    name: "Hodan Restaurant",
    location: "Mogadishu",
    menu: ["Rice", "Pasta", "Chicken", "Fish"]
};

console.log(restaurant.name);
console.log(restaurant.menu[0]);
console.log(restaurant.menu[3]);
//q17
 sttudent = {
    name: "Amina",
    courses: ["Statistics", "Python", "Machine Learning", "Database"]
};

student.courses.push("NLP");
student.courses[3] = "SQL";

console.log(student);
//q18
 studennt = {
    name: "Abdullahi",
    address: {
        city: "Mogadishu",
        district: "Hodan",
        street: "Makaar"
    }
};

console.log(student.name);
console.log(student.address.city);
//q19
customer = {
    name: "Khadra",
    account: {
        accountNumber: "ACC5001",
        accountType: "Savings",
        balance: 3200
    }
};

console.log(customer.name);
console.log(customer.account.balance);
//q20
 emplloyee = {
    name: "Hassan",
    position: "IT Manager",
    contact: {
        phone: "0611122334",
        email: "hassan@company.com"
    }
};

employee.contact.phone = "0619999999";

console.log(employee.contact);
//q21
sstudent = {
    name: "Mohamed",
    studentId: "S001",
    courses: ["JavaScript", "Database", "Networking"],
    address: {
        city: "Mogadishu",
        district: "Wadajir"
    }
};

console.log(student.name);
console.log(student.courses[1]);
console.log(student.address.city);
//q22
product = {
    name: "Laptop",
    price: 900,
    features: ["8GB RAM", "256GB SSD", "Core i5"],
    supplier: {
        name: "SomTech",
        country: "Somalia"
    }
};

console.log(product.name);
console.log(product.features);
console.log(product.supplier.name);
//q23
Student(name, age, major) {
    this.name = name;
    this.age = age;
    this.major = major;
}

student1 = new Student("Ali", 20, "Computer Science");
student2 = new Student("Amina", 22, "Data Science");

console.log(student1);
console.log(student2);
//q24
class Car {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }

    showInfo() {
        console.log(this.brand, this.year);
    }
}

 car1 = new Car("Toyota", 2022);
car2 = new Car("BMW", 2024);

car1.showInfo();
car2.showInfo();
//q25
jsonString = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';
student = JSON.parse(jsonString);
console.log(student.name);
console.log(student.courses);

student.university = "Jamhuriya University";

 updatedJSON = JSON.stringify(student);

console.log(updatedJSON);

