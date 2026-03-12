const generatebtn = document.getElementById("generate-btn");
const plattercontainer = document.querySelector(".palette-container");

generatebtn.addEventListener("click", generateplatter);
document.addEventListener("click", function(e){
    if(e.target.classList.contains("copy-btn")){
        const hexValue = e.target.previousElementSibling.textContent;

        navigator.clipboard.writeText(hexValue)
            .then(() => showCopySuccess(e.target))
            .catch(err => console.log(err));
    }else if(e.target.classList.contains("color")){
        const hexValue = e.target.nextElementSibling.querySelector(".hex-value").textContent;
        navigator.clipboard
                .writeText(hexValue)
                .then(() => showCopySuccess(e.target.nextElementSibling.querySelector(".copy-btn")))
                .catch(err => console.log(err));
    }
});
function showCopySuccess(element) {
    element.classList.remove("far", "fa-copy");
    element.classList.add("fas", "fa-check");
    element.style.color = "#4caf50";

    setTimeout(() => {
        element.classList.remove("fas", "fa-check");
        element.classList.add("far", "fa-copy");
        element.style.color = "";
    }, 2000);
}

// 
function generateplatter() {
    const color = [];

    for (let i = 0; i < 5; i++) {
        color.push(generateRandomColor());
    }
    updatePlatterDisplay(color);
    
}

function generateRandomColor () {
 const letter = "0123456789abcdef";  
 let color = "#"; 
 for (let index = 0; index < 6; index++) {
    color += letter[Math.floor(Math.random()*16)];    
 }
    return color;
}
function updatePlatterDisplay(colors) {
    const colorBoxes = plattercontainer.querySelectorAll(".color-box");
    
    colorBoxes.forEach((box, index) => {
        if (index < colors.length) {
            const color = colors[index];
            const colorDiv = box.querySelector(".color");
            const hexValue = box.querySelector(".hex-value");
            colorDiv.style.backgroundColor = color;
            hexValue.textContent = color.toUpperCase();
        }
    });
}
generateplatter();
