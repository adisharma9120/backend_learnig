// H1 ke buttons
document.querySelectorAll(".h1-btn").forEach((button) => {
  button.addEventListener("click", (event) => {
    const color = event.target.textContent.trim().toLowerCase();
    document.getElementById("Heading").style.color = color;
  });
});



// H2 ke buttons
document.querySelectorAll(".h2-btn").forEach((button) => {
  button.addEventListener("click", (event) => {
    const color = event.target.textContent.trim().toLowerCase();
    document.getElementById("para").style.color = color;
  });
}); 


