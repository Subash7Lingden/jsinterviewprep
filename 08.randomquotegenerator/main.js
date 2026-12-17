
const quoteWrapper = document.querySelector(".quote-wrapper");
const refreshButton = document.querySelector(".refresh-button");
const loadertext = document.querySelector('.loader');

function showLoader() {
   loadertext.classList.add('show');
   quoteWrapper.classList.add('hide') ;
}

function removeLoader() {
    loadertext.classList.remove('show');
    quoteWrapper.classList.remove('hide');
}



function fetchRandomQuote() {
    showLoader();

    fetch("https://dummyjson.com/quotes/random")
        .then((response) => response.json())
        .then((result) => {
            if (result) {
                displayQuote(result);
            }
        })
        .catch((error) => console.log(error))
        .finally(() => {
            removeLoader();
        });
}


function displayQuote(getQuote) {
  console.log(getQuote);

  quoteWrapper.innerHTML = `
    <div class="quote-item">
      <p>${getQuote.author}</p>
      <p>${getQuote.quote}</p>
    </div>
  `;
}

fetchRandomQuote();

refreshButton.addEventListener("click", () => {
  fetchRandomQuote();
});
