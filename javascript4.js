const name = "Nino";
name = "Giorgi";

// შეცდომა 1:
// const-ით შექმნილ ცვლადს ახალ მნიშვნელობას ვერ მივანიჭებთ.
// ერორი: TypeError: Assignment to constant variable.

// შეცდომა 2:
let score = 10;
let total = score + bonus;

// bonus ცვლადი შექმნილი არ არის.
// ერორი: ReferenceError: bonus is not defined.

// შეცდომა 3:
console.log(greeting);

// greeting ცვლადი შექმნილი არ არის.
// ერორი: ReferenceError: greeting is not defined.
