const box =document.getElementById("box")
const rgbCode =document.getElementById("rgbCode");
const genBtn =document.getElementById("genBtn")
const copyBtn =document.getElementById("copyBtn")

const generateRGBColor=()=>{
    const r = Math.floor(Math.random()*255)
    const g = Math.floor(Math.random()*255)
    const b = Math.floor(Math.random()*255)

    return `rgb(${r},${g},${b})`;
}

const updateColor =()=>{
    const color = generateRGBColor();
    box.style.backgroundColor=color;
    rgbCode.innerText=color;
}
const copyColorCode =()=>{
    navigator.clipboard.writeText(rgbCode.innerText);
}

genBtn.addEventListener("click",updateColor)
copyBtn.addEventListener("click",copyColorCode)