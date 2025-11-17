let btn = document.querySelector("button");
let colour = document.querySelector(".colour");

btn.addEventListener("click", function () {
  let c1 = Math.floor(Math.random() * 256);
  let c2 = Math.floor(Math.random() * 256);
  let c3 = Math.floor(Math.random() * 256);
  colour.style.backgroundColor = `rgb(${c1}, ${c2}, ${c3})`;
  colour.innerHTML = `${c1}, ${c2}, ${c3}`;
  colour.style.padding = "40px";
  colour.style.fontSize = "40px";
});
