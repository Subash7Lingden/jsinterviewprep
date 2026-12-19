
const paginationListWrapper = document.querySelector(".pagination-list");
const paginationNumber = document.querySelector(".pagination-numbers");
const previousButton = document.querySelector(".prev-btn");
const nextButton = document.querySelector(".next-btn");

// Create dummy cards
function createDummyData() {
    for (let i = 1; i <= 100; i++) {
        const li = document.createElement("li");
        li.textContent = `Card ${i}`;

        paginationListWrapper.appendChild(li);
    }
}

createDummyData();

// Get all list items
const extracAllListItems = document.querySelectorAll(
    ".pagination-list li"
);

// Pagination variables
const paginationLimit = 10;

const pageCount = Math.ceil(
    extracAllListItems.length / paginationLimit
);

let currentPage = 1;

// Create pagination buttons
function createPageNumber(getCurrentIndex) {
    const pageNumber = document.createElement("button");

    pageNumber.classList.add("pagination-number");
    pageNumber.textContent = getCurrentIndex;
    pageNumber.setAttribute("page-index", getCurrentIndex);

    paginationNumber.appendChild(pageNumber);
}

function createPaginationNumbers() {
    for (let i = 1; i <= pageCount; i++) {
        createPageNumber(i);
    }
}

// Handle active pagination number
function handleActiveCurrentPageNumber() {
    document.querySelectorAll(".pagination-number").forEach(button => {
        button.classList.remove("active-state");

        const getCurrentPageIndex = Number(
            button.getAttribute("page-index")
        );

        if (getCurrentPageIndex === currentPage) {
            button.classList.add("active-state");
        }
    });
}

// Disable button
function handleDisableButton(getBtn) {
    getBtn.classList.add("disabled");
    getBtn.disabled = true;
}

// Enable button
function handleEnableButton(getBtn) {
    getBtn.classList.remove("disabled");
    getBtn.disabled = false;
}

// Handle previous and next button status
function handlePaginationButtonStatus() {

    if (currentPage === 1) {
        handleDisableButton(previousButton);
    } else {
        handleEnableButton(previousButton);
    }

    if (currentPage === pageCount) {
        handleDisableButton(nextButton);
    } else {
        handleEnableButton(nextButton);
    }
}

// Handle current page
function handleCurrentPage(getCurrentPageNumber) {

    // Prevent invalid page numbers
    if (
        getCurrentPageNumber < 1 ||
        getCurrentPageNumber > pageCount
    ) {
        return;
    }

    currentPage = getCurrentPageNumber;

    handleActiveCurrentPageNumber();
    handlePaginationButtonStatus();

    const getPreviousRange =
        (currentPage - 1) * paginationLimit;

    const getCurrentRange =
        currentPage * paginationLimit;

    extracAllListItems.forEach((listItem, index) => {

        listItem.classList.add("hide-list-item");

        if (
            index >= getPreviousRange &&
            index < getCurrentRange
        ) {
            listItem.classList.remove("hide-list-item");
        }
    });
}

// Initialize pagination
createPaginationNumbers();

handleCurrentPage(1);

// Previous button
previousButton.addEventListener("click", () => {
    handleCurrentPage(currentPage - 1);
});

// Next button
nextButton.addEventListener("click", () => {
    handleCurrentPage(currentPage + 1);
});

// Number buttons
document.querySelectorAll(".pagination-number").forEach(button => {
    button.addEventListener("click", () => {
        const pageIndex = Number(
            button.getAttribute("page-index")
        );

        handleCurrentPage(pageIndex);
    });
});
