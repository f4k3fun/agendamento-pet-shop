const buttonShow = document.getElementById("show");
const modal = document.querySelector(".modal-contain");


buttonShow.addEventListener("click", (e)=> {
  modal.classList.add("visible");
})