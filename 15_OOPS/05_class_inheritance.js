class employee {
    constructor() {
        console.log("Employee Constructor Called");
    }

}


class manager extends employee {
}

let manager1 = new manager();
//See wheneve a object is create of a class the the class constutor function is called but in this case we have created object of the child class so the parent class constructor function is called becuase of inheritance / extends
console.log(manager1);
