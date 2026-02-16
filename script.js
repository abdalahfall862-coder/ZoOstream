const modal = document.getElementById("videoModal");
const playBtn = document.querySelector(".play-btn");
const closeBtn = document.querySelector(".close");

playBtn.addEventListener("click", () => {
    modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if(e.target === modal){
        modal.style.display = "none";
    }
});
