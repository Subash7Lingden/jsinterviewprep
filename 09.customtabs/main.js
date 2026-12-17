
const tabContainer = document.querySelector('.container');
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.content');

tabContainer.addEventListener('click', (event) => {
    const currentId = event.target.dataset.id;

    if (currentId) {
        // Remove active class from all buttons
        tabButtons.forEach((btn) => {
            btn.classList.remove('active');
        });

        // Add active class to the clicked button
        event.target.classList.add('active');

        // Remove active class from all content sections
        tabContents.forEach((content) => {
            content.classList.remove('active');
        });

        // Find the content section matching the clicked button
        const currentElement = document.getElementById(currentId);

        // Add active class to that content section
        if (currentElement) {
            currentElement.classList.add('active');
        }
    }
});
