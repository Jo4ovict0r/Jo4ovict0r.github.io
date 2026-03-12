
fetch("https://raw.githubusercontent.com/Jo4ovict0r/Hora/master/README.md")
  .then(res => res.text())
  .then(md => {
    const html = marked.parse(md);
    document.getElementById("hora-texto").innerHTML = html;
  });
fetch("https://raw.githubusercontent.com/Jo4ovict0r/Clima-front/master/README.md")
  .then(res => res.text())
  .then(md => {
    const html = marked.parse(md);
    document.getElementById("clima-texto").innerHTML = html;
  });
document.addEventListener("DOMContentLoaded", () => {

const modals = document.querySelectorAll("dialog");
modals.forEach(modal => modal.close());

const openButtons = document.querySelectorAll(".open-modal");

openButtons.forEach(button => {
    button.addEventListener("click", () => {
        const modalID = button.getAttribute('data-modal');
        const modal = document.getElementById(modalID);
        modal.showModal();
    });
});

});

const closeButtons = document.querySelectorAll(".close-modal");

closeButtons.forEach(button => {
    button.addEventListener("click", () => {
        const modalID = button.getAttribute('data-modal');
        const modal = document.getElementById(modalID);
        modal.close();
    });
});