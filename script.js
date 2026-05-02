function checkPassword() {
    let pass = document.getElementById("password").value;

    if (pass === "1234") {
        document.getElementById("login").style.display = "none";
        document.getElementById("main").style.display = "block";
    } else {
        document.getElementById("error").innerText = "Wrong password!";
    }
}

// Candle
function blowCandle() {
    document.getElementById("candle").src =
        "https://i.imgur.com/4M7IWwP.png";
}

// Gift
document.getElementById("gift").onclick = function () {
    this.src = "https://i.imgur.com/Z6X9Z9F.png";
    document.getElementById("giftMsg").innerText =
        "Surprise! ❤️";
};

// Letter
function showLetter() {
    document.getElementById("letter").style.display = "block";
}