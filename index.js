let btn1 = document.getElementById("myBtn");
let btn2 = document.getElementById("myBtn2");
let copyDiv = document.querySelector(".copyCode");
let gradientType = document.getElementById("gradientType");
let angleRange = document.getElementById("angle");
let angleValue = document.getElementById("angleValue");
let angleField = document.getElementById("angleField");

// Default values
let rgb1 = "rgb(92,145,229)";
let rgb2 = "rgb(152,63,198)";
let type = "linear";
let angle = 90;

// Function to generate random hex color
const hexValues = () => {
    let hexChars = "0123456789abcdef";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += hexChars[Math.floor(Math.random() * 16)];
    }
    return color;
};

// Update background and copy box
const updateGradient = () => {
    let gradientCSS = "";

    if (type === "linear") {
        gradientCSS = `linear-gradient(${angle}deg, ${rgb1}, ${rgb2})`;
        angleField.style.display = "block"; // show angle for linear
    } else {
        gradientCSS = `radial-gradient(circle, ${rgb1}, ${rgb2})`;
        angleField.style.display = "none"; // hide angle for radial
    }

    document.body.style.backgroundImage = gradientCSS;
    copyDiv.innerHTML = `background-image: ${gradientCSS}`;
};

// Button 1 random color
const handleButton1 = () => {
    rgb1 = hexValues();
    btn1.innerHTML = rgb1;
    updateGradient();
};

// Button 2 random color
const handleButton2 = () => {
    rgb2 = hexValues();
    btn2.innerHTML = rgb2;
    updateGradient();
};

// Change gradient type
gradientType.addEventListener("change", (e) => {
    type = e.target.value;
    updateGradient();
});

// Change angle
angleRange.addEventListener("input", (e) => {
    angle = e.target.value;
    angleValue.textContent = angle;
    updateGradient();
});

// Copy CSS code
copyDiv.addEventListener("click", () => {
    navigator.clipboard.writeText(copyDiv.innerText);
});

// Button listeners
btn1.addEventListener("click", handleButton1);
btn2.addEventListener("click", handleButton2);

// Initial load
updateGradient();
