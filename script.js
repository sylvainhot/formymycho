const progress = document.getElementById("progress");
const statusText = document.getElementById("status");
const final = document.getElementById("final");

const messages = [
    "Analyzing conversations...",
    "Counting your beautiful smiles...",
    "Calculating butterflies...",
    "Finding courage...",
    "Preparing confession...",
    "Almost there...",
    "Feelings detected."
];

let percent = 0;
let index = 0;

const loading = setInterval(() => {
    percent += 14;
    progress.style.width = percent + "%";

    if(index < messages.length){
        statusText.innerText = messages[index];
        index++;
    }

    if(percent >= 100){
        clearInterval(loading);

        setTimeout(() => {
            document.querySelector(".progress-box").style.display = "none";
            statusText.style.display = "none";
            document.getElementById("title").innerText =
                "System Report Complete";
            final.classList.remove("hidden");
        }, 1000);
    }
}, 900);

function answerYes(){
    document.getElementById("result").innerHTML =
    "Best decision ever. Thank you for giving us a chance.";
}

function answerNo(){
    document.getElementById("result").innerHTML =
    "Error 404: That answer was not expected.";
}