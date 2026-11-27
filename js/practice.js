// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Example of using it (you can delete this line):


// Task 1: Variables
// Info about me

const name = "Amna";
const city = "Oakville";
let visits = 0;

visits++;

show(`Hello, ${name} from ${city}. Visits: ${visits}`);


// Task 2: Function and if (ticketLabel)
// Determines ticket type based on age!!
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}
show(ticketLabel(8));
show(ticketLabel(30));
show(ticketLabel(70));


// Task 3: Array of places
// Creates an array of five places.
const places = ["Toronto", "Oakville", "Mississauga", "Brampton", "Burlington"];

// Shows how many places are in the array.
show(`There are ${places.length} places.`);

// Shows the last place in the array.
show(`The last place is ${places[places.length - 1]}.`);

// Lists every place using a for...of loop.
for (const place of places) {
  show(place);
}


// Task 4: Array of objects
// An array of four menu item objects
const menuItems = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Croissant", category: "Snacks", price: 3 },
  { title: "Sandwich", category: "Meals", price: 8 },
  { title: "Iced Coffee", category: "Drinks", price: 5 }
];

// Shows each item's title and price.
for (const item of menuItems) {
  show(`${item.title}: $${item.price}`);
}


// Task 5: Function with a loop (totalPrice)
// Sums together the prices of all items.
function totalPrice(items) {
  let total = 0;

  for (const item of items) {
    total += item.price;
  }

  return total;
}

// Shows the total price of the four menu items.
show(`Total price: $${totalPrice(menuItems)}`);
