// ✅ Example 1: Simple User Object with Name
let user = {
  _name: "Meghraj", // _name ek private jaisa variable treat ho raha hai

  // Getter - name ko safely access karne ke liye
  get name() {
    return this._name;
  },

  // Setter - name ko safely update karne ke liye
  set name(value) {
    if (value.length > 0) {
      this._name = value;
    } else {
      console.log("❌ Name cannot be empty!");
    }
  }
};

console.log("👤 User Name:", user.name); // Getter call
user.name = "Rohan";                    // Setter call
console.log("✅ Updated Name:", user.name);
user.name = "";                         // Invalid name test



// ✅ Example 2: Employee Salary Object
let employee = {
  _salary: 30000, // Salary ko private jaisa treat kar rahe hain

  // Getter - salary dekhne ke liye
  get salary() {
    return `Current Salary is ₹${this._salary}`;
  },

  // Setter - salary update karne ke liye (with validation)
  set salary(amount) {
    if (amount > 0) {
      this._salary = amount;
    } else {
      console.log("❌ Salary must be greater than 0!");
    }
  }
};

console.log("\n💼 Employee Salary:", employee.salary); // Getter
employee.salary = 40000;                               // Valid update
console.log("✅ Updated Salary:", employee.salary);
employee.salary = -5000;                                // Invalid salary



// ✅ Example 3: Product Stock Management
let product = {
  _stock: 50, // Internal stock value

  // Getter - stock check karne ke liye
  get stock() {
    return `Available stock: ${this._stock} items`;
  },

  // Setter - stock update karne ke liye
  set stock(value) {
    if (value >= 0) {
      this._stock = value;
    } else {
      console.log("❌ Stock cannot be negative");
    }
  }
};

console.log("\n📦 Product Stock:", product.stock);  // Getter
product.stock = 120;                                // Setter
console.log("✅ Updated Stock:", product.stock);
product.stock = -20;                                // Invalid test



// ✅ Example 4: Bank Account with Deposit & Withdraw
let bankAccount = {
  _balance: 1000,

  // Getter - balance check karne ke liye
  get balance() {
    return `Your balance is ₹${this._balance}`;
  },

  // Setter - deposit money
  set deposit(amount) {
    if (amount > 0) {
      this._balance += amount;
    } else {
      console.log("❌ Invalid deposit amount.");
    }
  },

  // Setter - withdraw money
  set withdraw(amount) {
    if (amount > 0 && amount <= this._balance) {
      this._balance -= amount;
    } else {
      console.log("❌ Invalid or insufficient funds.");
    }
  }
};

console.log("\n🏦 Bank Balance:", bankAccount.balance);
bankAccount.deposit = 500;                         // Deposit
console.log("✅ After Deposit:", bankAccount.balance);
bankAccount.withdraw = 300;                        // Withdraw
console.log("✅ After Withdraw:", bankAccount.balance);
bankAccount.withdraw = 2000;                       // Invalid withdraw
