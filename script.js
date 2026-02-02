function getQuote() {
  document.getElementById("quote").innerText = "Loading...";

  fetch("https://api.quotable.io/random")
    .then(response => response.json())
    .then(data => {
      document.getElementById("quote").innerText =
        `"${data.content}" — ${data.author}`;
    })
    .catch(() => {
      document.getElementById("quote").innerText =
        "Error fetching quote";
    });
}
