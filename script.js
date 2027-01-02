const container = document.querySelector(".container");
let eraserEnabled = false;
let drawMode = "hover";
let colorMode = "rainbow";
let mouseDown = false;
const colorPicker = document.querySelector("#color-picker");
colorPicker.style.display = "none";
document.addEventListener("mouseup", () => {
    mouseDown = false;
});

function CreateGrid(number){
    container.innerHTML = "";
    const blobSize = 520/number;
    for(let i = 0 ; i < number * number ; i++){
        const blob = document.createElement("div");
        blob.classList.add("blob")
        blob.style.height = `${blobSize}px`;
        blob.style.width = `${blobSize}px`;
        container.appendChild(blob);
    }
}CreateGrid(16);
AddHoverEvents();
function AddHoverEvents(){
const blobs = document.querySelectorAll(".blob");

blobs.forEach(blob => {
        blob.addEventListener("mouseover", () => {
            if(drawMode === "hover"){
                DrawBlob(blob);
            }
            else if(mouseDown){
                DrawBlob(blob);
            }
        });
        blob.addEventListener("mousedown", (event) => {
            if(drawMode === "click"){
                mouseDown = true;
                DrawBlob(blob);
                event.preventDefault();
            }
        });
    });
}

function DrawBlob(blob){
            if(eraserEnabled){
                blob.style.backgroundColor = "#FFFFFF";
                blob.style.opacity = 0;
                return;
            }

            if(getComputedStyle(blob).backgroundColor === "rgb(255, 255, 255)"){
                blob.style.opacity = 0.25;
                if(colorMode === "rainbow"){
                    const randomColor = Math.floor(Math.random() * 16777215).toString(16);
                    blob.style.backgroundColor = `#${randomColor.padStart(6, "0")}`;
                }
                else{
                    blob.style.backgroundColor = colorPicker.value;
                }
            }
            else{
                let currentOpacity = Number(blob.style.opacity);
                if(currentOpacity<1){
                    blob.style.opacity = Math.min(1,currentOpacity + 0.05);
                }
            }
}
const sizeLabel = document.getElementById("grid-size");
const slider = document.querySelector(".range");
slider.addEventListener("input",() => {
    const value = Number(slider.value);
    sizeLabel.textContent = `${value}X${value}`;
    CreateGrid(value);
    AddHoverEvents();
    
})

const clearButton = document.querySelector(".clear-button");
clearButton.addEventListener("click", () => {
    CreateGrid(Number(slider.value));
    AddHoverEvents();
});

const eraserButton = document.querySelector(".eraser-button");
eraserButton.addEventListener("click", () => {
    eraserEnabled = !eraserEnabled;
    eraserButton.style.backgroundColor = eraserEnabled ? "#333333" : "#EEEEEE";
    eraserButton.style.color = eraserEnabled ? "#FFFFFF" : "#333333";
});

const hoverModeButton = document.querySelector("#hover-mode");
const clickModeButton = document.querySelector("#click-mode");
hoverModeButton.addEventListener("click", () => {
    drawMode = "hover";
    hoverModeButton.classList.add("active");
    clickModeButton.classList.remove("active");
});
clickModeButton.addEventListener("click", () => {
    drawMode = "click";
    clickModeButton.classList.add("active");
    hoverModeButton.classList.remove("active");
});

const rainbowModeButton = document.querySelector("#rainbow-mode");
const singleColorModeButton = document.querySelector("#single-color-mode");
rainbowModeButton.addEventListener("click", () => {
    colorMode = "rainbow";
    colorPicker.style.display = "none";
    rainbowModeButton.classList.add("active");
    singleColorModeButton.classList.remove("active");
});
singleColorModeButton.addEventListener("click", () => {
    colorMode = "single";
    colorPicker.style.display = "block";
    singleColorModeButton.classList.add("active");
    rainbowModeButton.classList.remove("active");
});
