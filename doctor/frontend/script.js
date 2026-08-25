let currentScreen = 1;
let selectedLanguage = "English";

const steps = {
    1: "Welcome",
    2: "Language",
    3: "Consent",
    4: "Health conversation",
    5: "Documents",
    6: "Summary"
};

function goTo(number){

    document.querySelectorAll(".screen").forEach(screen=>{
        screen.classList.remove("active");
    });

    const target = document.getElementById("screen" + number);

    if(target){
        target.classList.add("active");
    }

    currentScreen = number;

    const progress = Math.round((number / 6) * 100);

    document.getElementById("progressBar").style.width = progress + "%";

    document.getElementById("stepLabel").textContent =
        steps[number];

    document.getElementById("stepCount").textContent =
        `Step ${number} of 6`;

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
}


function selectLanguage(element, language){

    document.querySelectorAll(".language-card")
        .forEach(card => card.classList.remove("selected"));

    element.classList.add("selected");

    selectedLanguage = language;

    document.getElementById("headerLanguage")
        .textContent = language;
}


function checkConsent(){

    const consent = document.getElementById("consent");

    if(!consent.checked){

        alert("Please provide your consent before continuing.");

        return;
    }

    goTo(4);
}


let recording = false;

function toggleRecording(){

    const button = document.getElementById("voiceButton");
    const status = document.getElementById("voiceStatus");

    recording = !recording;

    if(recording){

        button.classList.add("recording");

        status.textContent =
            "Listening… speak naturally";

    }else{

        button.classList.remove("recording");

        status.textContent =
            "Voice response captured ✓";
    }
}


function handleFiles(files){

    const list = document.getElementById("fileList");

    [...files].forEach(file => {

        const item = document.createElement("div");

        item.className = "file-item";

        item.innerHTML = `
            <div class="file-info">
                <div class="file-icon">📄</div>

                <div>
                    <strong>${file.name}</strong>
                    <div style="font-size:11px;color:#8aa0a8">
                        ${(file.size / 1024 / 1024).toFixed(2)} MB
                    </div>
                </div>
            </div>

            <span style="color:#3a9c82;font-size:12px;font-weight:700">
                Ready ✓
            </span>
        `;

        list.appendChild(item);
    });
}


function processData(){

    document.querySelectorAll(".screen").forEach(screen=>{
        screen.classList.remove("active");
    });

    document.getElementById("screenProcessing")
        .classList.add("active");

    document.getElementById("stepLabel")
        .textContent = "Processing";

    document.getElementById("stepCount")
        .textContent = "Preparing summary";

    document.getElementById("progressBar")
        .style.width = "90%";

    setTimeout(()=>{

        goTo(6);

    },2500);
}


function finish(){

    alert(
        "Patient summary successfully prepared for clinician review."
    );
}

