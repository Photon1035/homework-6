const user = {
  firstName: "Іван",
  lastName: "Петренко",

  account: {
    _balance: 1000,
    currency: "UAH",

    get balance() {
      return `${this._balance} ${this.currency}`;
    },

    set balance(value) {
      if (typeof value !== "number" || value < 0) {
        console.log("Помилка: баланс має бути невід'ємним числом");
        return;
      }
      this._balance = value;
    },
  },

  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  },

  set fullName(value) {
    const parts = value.split(" ");
    this.firstName = parts[0];
    this.lastName = parts[1] || "";
  },

  getSummary() {
    return `Користувач: ${this.fullName}, баланс: ${this.account.balance}`;
  },
};

console.log("Повне ім'я:", user.fullName);
console.log("Баланс:", user.account.balance);

user.fullName = "Олена Коваль";
user.account.balance = 2500;

console.log("Після зміни:");
console.log("Повне ім'я:", user.fullName);
console.log("Баланс:", user.account.balance);

user.account.balance = -100;
console.log("Баланс після некоректного значення:", user.account.balance);

console.log(user.getSummary());
