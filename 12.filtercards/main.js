// const categories = ["All", "Men", "Women", "Kids"];
// const content = [
//   {
//     id: "Men",
//     label: "Mens Shirt 1",
//   },
//   {
//     id: "Men",
//     label: "Mens Shirt 2",
//   },
//   {
//     id: "Men",
//     label: "Mens Shirt 3",
//   },
//   {
//     id: "Men",
//     label: "Mens Shirt 4",
//   },
//   {
//     id: "Men",
//     label: "Mens Shirt 5",
//   },

//   {
//     id: "Women",
//     label: "Women Shirt 1",
//   },
//   {
//     id: "Women",
//     label: "Women Shirt 2",
//   },
//   {
//     id: "Women",
//     label: "Women Shirt 3",
//   },
//   {
//     id: "Women",
//     label: "Women Shirt 4",
//   },
//   {
//     id: "Women",
//     label: "Women Shirt 5",
//   },
//   {
//     id: "Kids",
//     label: "Kids Shirt 1",
//   },
//   {
//     id: "Kids",
//     label: "Kids Shirt 2",
//   },
//   {
//     id: "Kids",
//     label: "Kids Shirt 3",
//   },
//   {
//     id: "Kids",
//     label: "Kids Shirt 4",
//   },
//   {
//     id: "Kids",
//     label: "Kids Shirt 5",
//   },
// ];

// const filterButtons = document.querySelector(".filter-bottons-wrapper");
// const contentWrapper = document.querySelector(".content-wrapper");

// unction createCategory() {
//   categories.forEach((category) => {
//     const buttonElement = document.createElement("button");
//     buttonElement.innerText = category;
//     buttonElement.classList.add("filter-button");
//     buttonElement.setAttribute("data-filter", category);

//     filterButtons.appendChild(buttonElement);
//   });
// }

// function createContent() {
//   content.forEach((contentItem) => {
//     const signleContentItem = document.createElement("div");
//     signleContentItem.classList.add("card", contentItem.id);
//     signleContentItem.textContent = contentItem.label;

//     contentWrapper.appendChild(signleContentItem);
//   });
// }

// createCategory();
// createContent();

// const allFilterButtons = document.querySelectorAll(".filter-button");
// const allCards = document.querySelectorAll(".card");

// console.log(allCards, allFilerButtons);

// function filterCardsByCategory(extracCurrentCategory, allCards) {
//   allCards.forEach((item) => {
//     const isShowAllCards = extracCurrentCategory.toLowerCase() === "all";
//     const isItemFiltered = !item.classList.contains(extracCurrentCategory);

//     if (isItemFiltered && !isShowAllCards) {
//       item.classList.add("hide");
//     } else {
//       item.classList.remove("hide");
//     }
//   });
// }

// allFilerButtons.forEach((singleFilterbuttonItem) => {
//   singleFilterbuttonItem.addEventListener("click", () => {
//     const extractCurrentCategory = singleFilterbuttonItem.dataset.filter;

//     console.log(extractCurrentCategory);
//     filterCardsByCategory(extractCurrentCategory, allCards);
//   });
// });



const categories = ["All", "Men", "Women", "Kids"];

const content = [
  { id: "Men", label: "Mens Shirt 1" },
  { id: "Men", label: "Mens Shirt 2" },
  { id: "Men", label: "Mens Shirt 3" },
  { id: "Men", label: "Mens Shirt 4" },
  { id: "Men", label: "Mens Shirt 5" },

  { id: "Women", label: "Women Shirt 1" },
  { id: "Women", label: "Women Shirt 2" },
  { id: "Women", label: "Women Shirt 3" },
  { id: "Women", label: "Women Shirt 4" },
  { id: "Women", label: "Women Shirt 5" },

  { id: "Kids", label: "Kids Shirt 1" },
  { id: "Kids", label: "Kids Shirt 2" },
  { id: "Kids", label: "Kids Shirt 3" },
  { id: "Kids", label: "Kids Shirt 4" },
  { id: "Kids", label: "Kids Shirt 5" },
];

// Select HTML elements
const filterButtonsWrapper = document.querySelector(
  ".filter-bottons-wrapper"
);

const contentWrapper = document.querySelector(".content-wrapper");

// Create category filter buttons
function createCategoryButtons() {
  categories.forEach((category) => {
    const button = document.createElement("button");

    button.textContent = category;
    button.classList.add("filter-button");
    button.setAttribute("data-filter", category);

    filterButtonsWrapper.appendChild(button);
  });
}

// EXPLAINATION 
// 1. The function
// function createCategoryButtons() {


// This creates a function called createCategoryButtons.

// A function is a block of code that you can run whenever you need it.
// 2. Loop through the categories
// categories.forEach((category) => {


// - categories is your array, for example: ["All", "Men", "Women", "Kids"].
// - .forEach() loops through every item in the array.
// - category represents the current item.
// So the loop runs four times:
// Loop	category
// 1	"""All"""
// 2	"""Men"""
// 3	"""Women"""
// 4	"""Kids"""
// 3. Create a button
// const button = document.createElement("button");


// This creates a new HTML button using JavaScript.

// It's like creating this HTML:
// <button></button>


// But at this point, it hasn't been added to your webpage yet.
// 4. Add text to the button
// button.textContent = category;


// This puts the current category name inside the button.

// For example, when category is "Men", the button becomes:
// <button>Men</button>


// 5. Add a CSS class
// button.classList.add("filter-button");


// This gives the button a class called filter-button.

// It becomes:
// <button class="filter-button">Men</button>


// You can use this class to style all your filter buttons with CSS.
// 6. Add a data attribute
// button.setAttribute("data-filter", category);


// This adds a custom HTML attribute to the button.

// For example:
// <button class="filter-button" data-filter="Men">Men</button>


// Why do we need data-filter?

// Later, when someone clicks the button, you can read its category using:
// button.dataset.filter


// That tells JavaScript which category the user selected.
// 7. Add the button to the webpage
// filterButtonsWrapper.appendChild(button);


// This puts the newly created button inside your HTML element called filterButtonsWrapper.

// For example, if your HTML looks like this:
// <div class="filter-bottons-wrapper"></div>


// JavaScript adds all four buttons inside that div.

// Create content cards
function createContentCards() {
  content.forEach((contentItem) => {
    const card = document.createElement("div");

    card.classList.add("card", contentItem.id);
    card.textContent = contentItem.label;

    contentWrapper.appendChild(card);
  });
}

// Generate buttons and cards
createCategoryButtons();
createContentCards();

// Select all generated buttons and cards
const allFilterButtons = document.querySelectorAll(".filter-button");
const allCards = document.querySelectorAll(".card");

// Filter cards by category
function filterCardsByCategory(selectedCategory) {
  allCards.forEach((card) => {
    const showAllCards = selectedCategory.toLowerCase() === "all";
    const matchesCategory = card.classList.contains(selectedCategory);

    if (showAllCards || matchesCategory) {
      card.classList.remove("hide");
    } else {
      card.classList.add("hide");
    }
  });
}

// Add click events to filter buttons
allFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    filterCardsByCategory(selectedCategory);
  });
});

