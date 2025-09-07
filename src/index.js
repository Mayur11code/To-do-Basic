import "./main.css"
import * as display from "./dom.js"


const dummy = document.querySelector(".dummy");

dummy.addEventListener("click", (e) => {
        dummy.classList.toggle("clicked");
        let node = e.target.closest(".item").querySelectorAll(".todo")
        Array.from(node).forEach((item) => {
            if (!display.disp.show) {
                item.classList.remove("invisible");
            }
            else item.classList.add("invisible");
        })
        display.change();
    })


