
// Bill splitting calculator

let billText = "125";
let bill = Number(billText);

let friends = 4;
let wallet = 150;

// Find the remainder
let remainder = bill % friends;

// Calculate each friend's whole share
let share = (bill - remainder) / friends;

console.log("Total bill:", bill);
console.log("Number of friends:", friends);
console.log("Each friend's share:", share);
console.log("Remainder:", remainder);


// Check if the number of friends is even or odd
console.log("Are friends even?", friends % 2 === 0);

// Check two conditions using &&
console.log("Can I pay?", wallet >= bill && bill > 0);

// Convert a non-numeric string
console.log("Number('ten'):", Number("ten")); // NaN, because "ten" cannot be converted into a number.
