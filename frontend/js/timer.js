// ============================================================
// SMART STUDY TIMER
// welcome.js
// ============================================================

// ============================================================
// PAGE INITIALIZATION
// ============================================================

document.addEventListener("DOMContentLoaded", function () {
    initializeBackground();
    initializeAudio();
    initializeTimer();
});

// ============================================================
// LOGOUT
// ============================================================

function logoutUser() {
    fetch("http://localhost:8081/api/v1/user/logout", {
        method: "GET",
        credentials: "include"
    })
    .then(function (response) {
        if (!response.ok) {
            throw new Error(
                "Logout request failed with status: " + response.status
            );
        }
        return response.json();
    })
    .then(function (data) {
        console.log("Logout response:", data);

        if (data.status === true) {
            // Remove the stored username
            sessionStorage.removeItem("username");
            localStorage.removeItem("username");

            console.log("User logged out successfully.");

            // Redirect to login
            window.location.href = "/login.html";
        } else {
            console.error("Logout failed:", data.message);
        }
    })
    .catch(function (error) {
        console.error("Error during logout:", error);
    });
}


// ============================================================
// BACKGROUND
// ============================================================

let currentBackground = "/frontend/images/default-background.jpg";


function initializeBackground() {
    const backgroundInput = document.getElementById("background-input");

    // Set default background
    setDefaultBackground();

    // Background upload
    if (backgroundInput) {
        backgroundInput.addEventListener("change", function (event) {
            changeBackground(event);
        });
    }
}


function setDefaultBackground() {
    document.body.style.backgroundImage = `url(${currentBackground})`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.transition = "background-image 0.5s ease-in-out";
}


function changeBackground(event) {
    const file = event.target.files[0];

    if (!file) {
        return;
    }

    const validFormats = [
        "image/jpeg",
        "image/png"
    ];

    if (!validFormats.includes(file.type)) {
        alert("Please select a JPG or PNG file.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {
        const newBackground = event.target.result;

        document.body.style.backgroundImage = `url(${newBackground})`;
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundPosition = "center";
        document.body.style.backgroundRepeat = "no-repeat";
        document.body.style.transition = "background-image 0.5s ease-in-out";

        currentBackground = newBackground;
    };

    reader.readAsDataURL(file);
}


// ============================================================
// AUDIO
// ============================================================

function initializeAudio() {
    const audioSelect = document.getElementById("audio-select");

    if (audioSelect) {
        audioSelect.addEventListener("change", function () {
            playAudio(this.value);
        });
    }
}


function playAudio(videoId) {
    const iframe = document.getElementById("youtube-audio");
    const videoContainer = document.querySelector(".video-container");

    if (!iframe) {
        return;
    }

    iframe.src = "https://www.youtube.com/embed/" + videoId;

    if (videoContainer) {
        videoContainer.style.display = "block";
    }
}


// ============================================================
// TIMER VARIABLES
// ============================================================

let timerInterval = null;
let seconds = 0;
let timeSpentStudying = 0;
let breakTime = 0;
let numberOfStudySessions = 0;
let mode = "";
let sessionStarted = false;
let studyTimestamps = [];
let currentStudyTime = 0;
let currentBreakTime = 0;
let startTime = null;
let endTime = null;


// ============================================================
// TIMER ELEMENTS
// ============================================================

let timerElement;
let toggleButton;
let endSessionButton;
let statusElement;


// ============================================================
// TIMER INITIALIZATION
// ============================================================

function initializeTimer() {
    timerElement = document.getElementById("timer");
    toggleButton = document.getElementById("toggleButton");
    endSessionButton = document.getElementById("endSessionButton");
    statusElement = document.getElementById("status");

    if (!timerElement || !toggleButton || !endSessionButton || !statusElement) {
        console.error("Timer elements could not be found.");
        return;
    }

    // Set initial timer state
    resetTimerDisplay();

    // Start / Break button
    toggleButton.addEventListener("click", toggleMode);

    // End session button
    endSessionButton.addEventListener("click", endStudySession);
}


// ============================================================
// RESET TIMER DISPLAY
// ============================================================

function resetTimerDisplay() {
    mode = "";
    seconds = 0;
    currentStudyTime = 0;
    currentBreakTime = 0;
    timerElement.innerText = formatTime(seconds);
    statusElement.innerText = "Ready to study";
    toggleButton.innerText = "Start Study Session";
    sessionStarted = false;
}


// ============================================================
// START STUDY TIMER
// ============================================================

function startStudyTimer() {
    mode = "study";
    currentStudyTime = timeSpentStudying;
    statusElement.innerText = "Study Time";
    timerElement.style.color = "white";
    startTimer();
}


// ============================================================
// START BREAK TIMER
// ============================================================

function startBreakTimer() {
    mode = "break";
    currentBreakTime = 0;
    statusElement.innerText = "Break Time";
    timerElement.style.color = "gray";
    startTimer();
}


// ============================================================
// START TIMER
// ============================================================

function startTimer() {
    if (timerInterval) {
        return;
    }

    timerInterval = setInterval(function () {
        if (mode === "study") {
            timeSpentStudying = currentStudyTime++;
        } else if (mode === "break") {
            breakTime = currentBreakTime++;
        }

        timerElement.innerText = formatTime(
            mode === "study" ? currentStudyTime : currentBreakTime
        );
    }, 1000);
}


// ============================================================
// TOGGLE STUDY / BREAK
// ============================================================

function toggleMode() {
    if (!sessionStarted) {
        startStudyTimer();
        sessionStarted = true;
        numberOfStudySessions++;
        startTime = new Date();
        studyTimestamps.push(startTime.toISOString());
        toggleButton.innerText = "Start Break";
    } else if (mode === "study") {
        startBreakTimer();
        toggleButton.innerText = "Start Study";
    } else if (mode === "break") {
        startStudyTimer();
        toggleButton.innerText = "Start Break";
    }
}


// ============================================================
// END STUDY SESSION
// ============================================================

function endStudySession() {
    clearInterval(timerInterval);
    timerInterval = null;

    // Save the current study data
    saveTimeData1();
    saveTimeData2();

    endTime = new Date();
    studyTimestamps.push(endTime.toISOString());

    // Reset the timer
    resetTimerDisplay();
    toggleButton.innerText = "Start Study Session";
    sessionStarted = false;
}


// ============================================================
// FORMAT TIME
// ============================================================

function formatTime(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const remainingSeconds = totalSeconds % 60;

    return (
        `${hours < 10 ? "0" : ""}${hours}:` +
        `${minutes < 10 ? "0" : ""}${minutes}:` +
        `${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`
    );
}


// ============================================================
// FORMAT DATE
// ============================================================

function formatDateToYYYYMMDD(date) {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${year}-${month}-${day}`;
}


// ============================================================
// CURRENT USER
// ============================================================

function getCurrentUsername() {
    return (
        sessionStorage.getItem("username") ||
        localStorage.getItem("username")
    );
}


// ============================================================
// SAVE DAILY TIMER DATA
// ============================================================

function saveTimeData1() {
    if (!studyTimestamps[0]) {
        console.error("No study timestamp available.");
        return;
    }

    const username = getCurrentUsername();

    if (!username) {
        console.error("No logged-in username found.");
        return;
    }

    if (!timeSpentStudying || !numberOfStudySessions) {
        console.error("Missing required study data.");
        return;
    }

    const formattedTimestamp = formatDateToYYYYMMDD(
        new Date(studyTimestamps[0])
    );

    const timerData = {
        username: username,
        timeSpentStudying: timeSpentStudying,
        numberOfStudySessions: numberOfStudySessions
    };

    console.log(
        `User: ${username} - Study Time: ${timeSpentStudying} - Study Sessions: ${numberOfStudySessions}`
    );
    console.log("Study Timestamp:", formattedTimestamp);

    const url = `http://localhost:8082/api/v1/timer/save-day-timer?timestamp=${formattedTimestamp}`;

    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(timerData)
    })
    .then(function (response) {
        if (!response.ok) {
            throw new Error("Failed to save daily timer data.");
        }
        return response.json();
    })
    .then(function (data) {
        console.log("Daily time data saved:", data);
    })
    .catch(function (error) {
        console.error("Error saving daily time data:", error);
    });
}


// ============================================================
// SAVE WEEKLY TIMER DATA
// ============================================================

function saveTimeData2() {
    if (!studyTimestamps[0]) {
        console.error("No study timestamp available.");
        return;
    }

    const username = getCurrentUsername();

    if (!username) {
        console.error("No logged-in username found.");
        return;
    }

    if (!timeSpentStudying || !numberOfStudySessions) {
        console.error("Missing required study data.");
        return;
    }

    const formattedTimestamp = formatDateToYYYYMMDD(
        new Date(studyTimestamps[0])
    );

    const timerData = {
        username: username,
        timeSpentStudying: timeSpentStudying,
        numberOfStudySessions: numberOfStudySessions
    };

    console.log(
        `User: ${username} - Study Time: ${timeSpentStudying} - Study Sessions: ${numberOfStudySessions}`
    );
    console.log("Study Timestamp:", formattedTimestamp);

    const url = `http://localhost:8082/api/v1/timer/save-week-timer?timestamp=${formattedTimestamp}`;

    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(timerData)
    })
    .then(function (response) {
        if (!response.ok) {
            throw new Error("Failed to save weekly timer data.");
        }
        return response.json();
    })
    .then(function (data) {
        console.log("Weekly time data saved:", data);
    })
    .catch(function (error) {
        console.error("Error saving weekly time data:", error);
    });
}