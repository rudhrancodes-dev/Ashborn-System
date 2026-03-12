const users = {
    "ashborn": { password: "Ashborn@123", role: "ADMIN" },
    "athira": { password: "meow", role: "USER" },
    "manoj": { password: "6yVUpLdJ6GWPjmn", role: "USER" },
    "HODCYS": { password: "Psc9sSEebC95GnX", role: "USER" }
};

document.getElementById('loginForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const u = document.getElementById('username').value;
    const p = document.getElementById('password').value;
    const creds = users[u];

    if (creds && creds.password === p) {
        localStorage.setItem('userRole', creds.role);
        localStorage.setItem('userName', u);
        window.location.href = 'dashboard.html';
    } else {
        const err = document.getElementById('error');
        if (err) {
            err.classList.remove('hidden');
            err.style.color = "#ff4d4d"; // Red warning
            err.innerText = "ACCESS DENIED: INVALID CREDENTIALS";
        }
    }
});

function logout() {
    localStorage.clear();
    window.location.href = 'index.html';
}