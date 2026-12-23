import "./style.css"
import "@fortawesome/fontawesome-free"

const body = document.querySelector("body")
const button = document.querySelector("#toggle")
const h1 = document.querySelector("h1")
button.addEventListener("click", ()=>{

    if (body.classList.contains("light")) { 
        body.classList.remove("light")
        body.classList.add("dark")
        button.textContent = "Light mode"
    }

    else{ 
        body.classList.add("light")
        body.classList.remove("dark") 
        button.textContent = "Dark mode"
    }
    
})