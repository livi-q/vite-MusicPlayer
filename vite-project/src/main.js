import "./style.css"
import "@fortawesome/fontawesome-free"

const body = document.querySelector("body")
const button = document.querySelector("button")
const h1 = document.querySelector("h1")
button.addEventListener("click", ()=>{

    if (body.classList.contains("light")) { 
        body.classList.remove("light")
        body.classList.add("dark")}
    else{ 
        body.classList.add("light")
        body.classList.remove("dark") 
    }
    console.log((body.classList.contains("light")))
    h1.textContent += 'skin eva dog '
})