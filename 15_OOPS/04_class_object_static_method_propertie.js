//Class is sugarCoated form of constructor function
//Kaam pehle jaisa hi hai but uske andar pehle wale hi kaam hote hai
//Inheritance is a way to reuse the code of parent class in child class


class Person {
    constructor(n, a) {
        console.log("Person Created"); //To check whether the constructor is called or not

        this.name = n;
        this.age = a;
    }

    sayHi() {
        console.log("Hi");
    }



    static hello() {
        console.log("Hello")
    }

    static sproperty = "Static Property";
}

let person1 = new Person("Ajeet", 26);
person1.sayHi();
//When =ever you create a object with class it will create an empty object and the constructor functoion will be automaticlly called
console.log(person1);


let person2 = new Person();
//When =ever you create a object with class it will create an empty object and the constructor functoion will be automaticlly called
console.log(person2);

// To call the static Method and Property
Person.hello();
console.log(Person.sproperty);

// Wrong Way by using object
// person1.hello();
// console.log(person1.sproperty);




//The constuctor method is always called and it is known as constructor function
//The method which we have written inside the class is known as prototype method because they are attached in the prototype , now also known as prototype chaining
//The method which is written with static keyword is known as static method and it is called by classname.method() . it will not be shown in the object protoype , it remain with class only

//We can define three type of method in a class
//1. Constructor method /Constructor function
//2. Prototype method /Custom Created Method
//3. Static method / it is called by classname.method() not by objectname.method()