const textInput = document.getElementById("textInput");
const speakBtn = document.getElementById("speakBtn");
const stopBtn = document.getElementById("stopBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");
const status = document.getElementById("status");
const language = document.getElementById("language");
const dots = document.getElementById("dots");

let utterance;

speakBtn.onclick = () => {
    if (!textInput.value.trim()) {
        status.textContent = "Please enter text";
        return;
    }

    speechSynthesis.cancel();
    utterance = new SpeechSynthesisUtterance(textInput.value);
    utterance.lang = language.value;

    dots.style.display = "flex";
    status.textContent = "Speaking...";

    utterance.onend = () => {
        dots.style.display = "none";
        status.textContent = "Completed";
    };

    speechSynthesis.speak(utterance);
};

stopBtn.onclick = () => {
    speechSynthesis.cancel();
    dots.style.display = "none";
    status.textContent = "Stopped";
};

clearBtn.onclick = () => {
    textInput.value = "";
    status.textContent = "Cleared";
};

copyBtn.onclick = () => {
    navigator.clipboard.writeText(textInput.value);
    status.textContent = "Text copied";
};
