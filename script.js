const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav_links");

toggle.addEventListener("click", () => {
  toggle.classList.toggle("active");
  nav.classList.toggle("active");
});

const btn = document.getElementById("plusBtn");
const dropdown = document.querySelector(".dropdown");

btn.addEventListener("click", () => {
  dropdown.classList.toggle("active");
});

// document.getElementById("plusBtn").onclick = function () {
//   let dropDown = document.createElement("div");
//   dropDown.className = "drpoTxt";
//   dropDown.style.backgroundColor = "black";
//   dropDown.style.color = "white";
//   dropDown.style.padding = "15px";
//   dropDown.style.position = "absolute";
//   dropDown.style.width = "99%";
//   dropDown.style.top = "50px";
//   dropDown.style.borderTop = "1px";
//   dropDown.style.borderTopColor = "#7575d8";
//   dropDown.style.borderRadius = " 0 0 20px 20px";
//   dropDown.innerHTML = `<p>
//   Framer is a web builder for creative pros. Be sure to check out framer.com to learn more.
// </p>`;
//   plusBtn.appendChild(dropDown);
// };
