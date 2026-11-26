function fetchUserProfile() {
    const username = sessionStorage.getItem('username') || localStorage.getItem('username');

    if (!username) {
        console.error("User is not logged in.");
        return;
    }

    console.log(`Fetching profile for username: ${username}`);

    fetch(`http://localhost:8081/api/v1/user/profile?username=${encodeURIComponent(username)}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Failed to fetch user data');
        }
        return response.json();
    })
    .then(data => {
        console.log('Profile Data:', data);

        document.getElementById('username').textContent = data.username || 'N/A';
        document.getElementById('firstName').textContent = data.firstName || 'N/A';
        document.getElementById('lastName').textContent = data.lastName || 'N/A';
        document.getElementById('email').textContent = data.email || 'N/A';
    })
    .catch(error => {
        console.error('Error fetching user data:', error);
    });
}

function fetchUserProfile2() {
    const username = sessionStorage.getItem('username') || localStorage.getItem('username');

    if (!username) {
        console.error("User is not logged in.");
        return;
    }

    console.log(`Fetching profile and timer for username: ${username}`);

    fetch(`http://localhost:8082/api/v1/timer/profile-current-week?username=${encodeURIComponent(username)}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Failed to fetch timer data');
        }
        return response.json();
    })
    .then(data => {
        console.log('Profile and Timer Data:', data);

        if (data && data.timeSpentStudying !== undefined) {
            document.getElementById('timeSpent').textContent = formatTime(data.timeSpentStudying);
            document.getElementById('numOfSessions').textContent = data.numberOfStudySessions || 'N/A';
            document.getElementById('weekStart').textContent = data.weekStartDate || 'N/A';
            document.getElementById('weekEnd').textContent = data.weekEndDate || 'N/A';
        } else {
            console.error('Timer data is missing or invalid:', data);
            document.getElementById('timeSpent').textContent = 'N/A';
            document.getElementById('numOfSessions').textContent = 'N/A';
            document.getElementById('weekStart').textContent = 'N/A';
            document.getElementById('weekEnd').textContent = 'N/A';
        }
    })
    .catch(error => {
        console.error('Error fetching user and timer data:', error);
        document.getElementById('timeSpent').textContent = 'Error';
        document.getElementById('numOfSessions').textContent = 'Error';
        document.getElementById('weekStart').textContent = 'Error';
        document.getElementById('weekEnd').textContent = 'Error';
    });
}

function fetchUserProfile3() {
    const username = sessionStorage.getItem('username') || localStorage.getItem('username');

    if (!username) {
        console.error("User is not logged in.");
        return;
    }

    console.log(`Fetching profile and timer for username: ${username}`);

    fetch(`http://localhost:8082/api/v1/timer/profile-current-day?username=${encodeURIComponent(username)}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Failed to fetch timer data');
        }
        return response.json();
    })
    .then(data => {
        console.log('Profile and Timer Data:', data);

        if (data && data.timeSpentStudying !== undefined) {
            document.getElementById('timeSpent2').textContent = formatTime(data.timeSpentStudying);
            document.getElementById('numOfSessions2').textContent = data.numberOfStudySessions || 'N/A';
            document.getElementById('day').textContent = data.currentDay || 'N/A';
        } else {
            console.error('Timer data is missing or invalid:', data);
            document.getElementById('timeSpent2').textContent = 'N/A';
            document.getElementById('numOfSessions2').textContent = 'N/A';
            document.getElementById('day').textContent = 'N/A';
        }
    })
    .catch(error => {
        console.error('Error fetching user and timer data:', error);
        document.getElementById('timeSpent2').textContent = 'Error';
        document.getElementById('numOfSessions2').textContent = 'Error';
        document.getElementById('day').textContent = 'Error';
    });
}

// Utility function to format time (hh:mm:ss)
function formatTime(seconds) {
    if (seconds == null || isNaN(seconds)) {
        return 'N/A';
    }

    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${hrs}h ${mins}m ${secs}s`;
}

document.addEventListener("DOMContentLoaded", function () {
    fetchUserProfile();
    fetchUserProfile2();
    fetchUserProfile3();
});