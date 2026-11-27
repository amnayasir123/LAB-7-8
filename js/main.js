// Lab 7: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.
// AI Use: I used ChatGPT to help me understand JavaScript concepts,
// explain functions and event listeners, and troubleshoot errors.
// However, I wrote and tested the code myself in VS Code.

// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.
// Changes the page heading.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Welcome to The Campus Cafe!";

// Toggles the note between hidden and visible.
const noteBtn = document.querySelector("#noteBtn");
const note = document.querySelector("#note");

noteBtn.addEventListener("click", function() {
  note.classList.toggle("d-none");

  if (note.classList.contains("d-none")) {
    noteBtn.textContent = "Show note";
    noteBtn.setAttribute("aria-expanded", "false");
  } else {
    noteBtn.textContent = "Hide note";
    noteBtn.setAttribute("aria-expanded", "true");
  }
});

// Toggles between light mode and dark mode.
const themeBtn = document.querySelector("#themeBtn");
const html = document.documentElement;

themeBtn.addEventListener("click", function() {
  if (html.getAttribute("data-bs-theme") === "light") {
    html.setAttribute("data-bs-theme", "dark");
    themeBtn.textContent = "Light mode";
    themeBtn.setAttribute("aria-pressed", "true");
  } else {
    html.setAttribute("data-bs-theme", "light");
    themeBtn.textContent = "Dark mode";
    themeBtn.setAttribute("aria-pressed", "false");
  }
});


// - Hide note button (#noteBtn): toggle the class d-none on #note,
//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.
// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.

// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
// - Draw the cards into #tourList with map and join.
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.
// Returns a price label depending on the item's price.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } else {
    return "$" + price;
  }
}
// Creates the HTML for one menu item card
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${item.title}</h5>
          <p class="card-text">${item.category}</p>
          <p class="card-text">${priceLabel(item.price)}</p>
          <button class="btn btn-primary save-btn"
            data-id="${item.id}"
            aria-pressed="false">
            Save
          </button>
        </div>
      </div>
    </div>
  `;
}
// Shows the menu cards on the page
const tourList = document.querySelector("#tourList");

tourList.innerHTML = items.map(cardHTML).join("");

// Handles clicks on all Save buttons.
const savedCount = document.querySelector("#savedCount");

tourList.addEventListener("click", function(event) {
  const button = event.target.closest(".save-btn");

  if (!button) {
    return;
  }

  const card = button.closest(".card");
  card.classList.toggle("is-saved");

  if (card.classList.contains("is-saved")) {
    button.textContent = "Saved";
    button.setAttribute("aria-pressed", "true");
  } else {
    button.textContent = "Save";
    button.setAttribute("aria-pressed", "false");
  }

  const savedItems = tourList.querySelectorAll(".is-saved");
  savedCount.textContent = savedItems.length;
});



// PART D: FILTER AND SEARCH
// Keeps the selected category and search text.
let activeCategory = "All";
let query = "";

// Gets the results count element
const count = document.querySelector("#count");

// Filters the items and updates the cards and count
function update() {
  const filteredItems = items.filter(function(item) {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;

    const matchesSearch =
      (item.title + " " + item.category).toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  // Displays the matching cards
  tourList.innerHTML = filteredItems.map(cardHTML).join("");

  // Updates the results count
  if (filteredItems.length === 0) {
    count.textContent = "No items found.";
  } else {
    count.textContent = `Showing ${filteredItems.length} of ${items.length} items`;
  }
}

// Displays all items when the page first loads!!
update();

// Handles clicks on the category filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    activeCategory = button.dataset.category;

    filterButtons.forEach(function(btn) {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-pressed", "false");
    });

    button.classList.add("is-active");
    button.setAttribute("aria-pressed", "true");

    update();
  });
});


// Updates the results when the user types in the search box and shows what you want!
const searchBox = document.querySelector("#searchBox");

searchBox.addEventListener("input", function() {
  query = searchBox.value.trim().toLowerCase();
  update();
});




// - Two state variables: activeCategory and query.
// - One update() function: filter the items, draw them, update #count.
// - Category buttons (.filter-btn) set activeCategory, move is-active and aria-pressed.
// - #searchBox (input event) sets query. Ignore capital letters.
// - #count shows "Showing 3 of 8 items". If nothing matches, show a message.
