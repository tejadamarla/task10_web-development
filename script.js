const quoteBtn = document.getElementById("quoteBtn");
const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");
const loadingText = document.getElementById("loading");
const errorText = document.getElementById("error");

function getQuote() {
    // show loading
    loadingText.classList.remove("hidden");
    errorText.textContent = "";
    quoteText.textContent = "";
    authorText.textContent = "";

    fetch("https://dummyjson.com/quotes/random")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Network error");
            }
            return response.json();
        })
        .then(function (data) {
            // update UI
            quoteText.textContent = `"${data.quote}"`;
            authorText.textContent = `— ${data.author}`;
        })
        .catch(function () {
            errorText.textContent = "Something went wrong. Please try again.";
        })
        .finally(function () {
            // hide loading
            loadingText.classList.add("hidden");
        });
}

quoteBtn.addEventListener("click", getQuote);
