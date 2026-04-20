function generatePassword() {
    let length = document.getElementById("length").value;

    let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let lower = "abcdefghijklmnopqrstuvwxyz";
    let numbers = "0123456789";
    let symbols = "!@#$%^&*()";

    let allChars = "";

    if (document.getElementById("uppercase").checked) allChars += upper;
    if (document.getElementById("lowercase").checked) allChars += lower;
    if (document.getElementById("numbers").checked) allChars += numbers;
    if (document.getElementById("symbols").checked) allChars += symbols;

    if (allChars === "") {
        alert("Select at least one option!");
        return;
    }

    let password = "";

    for (let i = 0; i < length; i++) {
        password += allChars[Math.floor(Math.random() * allChars.length)];
    }

    document.getElementById("password").value = password;
    const passField = document.getElementById("password");

passField.style.transform = "scale(1.1)";
setTimeout(() => {
    passField.style.transform = "scale(1)";
}, 150);
    let strengthText = "Weak";

if (length >= 12) strengthText = "Strong";
else if (length >= 8) strengthText = "Medium";

document.getElementById("strength").innerText = "Strength: " + strengthText;
}

function copyPassword() {
    let pass = document.getElementById("password");
    pass.select();
    document.execCommand("copy");
    alert("Copied!");
}
const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("length-value");

lengthSlider.addEventListener("input", () => {
    lengthValue.innerText = lengthSlider.value;
});
function resetFields() {
    // Clear password
    document.getElementById("password").value = "";

    // Reset length to default (10)
    document.getElementById("length").value = 10;
    document.getElementById("length-value").innerText = 10;

    // Uncheck all options
    document.getElementById("uppercase").checked = false;
    document.getElementById("lowercase").checked = false;
    document.getElementById("numbers").checked = false;
    document.getElementById("symbols").checked = false;

    // Reset strength text
    document.getElementById("strength").innerText = "";
}