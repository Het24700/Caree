document.addEventListener("DOMContentLoaded", () => {
    checkLoginState();
    initNavbarScroll();
});

function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
}

// SIGNUP LOGIC
function handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (password.length < 6) {
        showToast("Password must be at least 6 characters.", "error");
        return;
    }
    if (localStorage.getItem("user_" + email)) {
        showToast("Account already exists. Please login.", "error");
        return;
    }
    const user = { name, email, password };
    localStorage.setItem("user_" + email, JSON.stringify(user));
    showToast("Account created! Redirecting to login...", "success");
    setTimeout(() => { window.location.href = "login.html"; }, 1500);
}

// LOGIN LOGIC
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const userStr = localStorage.getItem("user_" + email);

    if (!userStr) {
        showToast("No account found with this email.", "error");
        return;
    }
    const user = JSON.parse(userStr);
    if (user.password === password) {
        sessionStorage.setItem("currentUser", user.name);
        sessionStorage.setItem("currentEmail", email);
        showToast(`Welcome back, ${user.name}!`, "success");
        setTimeout(() => { window.location.href = "index.html"; }, 1200);
    } else {
        showToast("Incorrect password. Please try again.", "error");
    }
}

// LOGOUT LOGIC
function logout() {
    sessionStorage.removeItem("currentUser");
    sessionStorage.removeItem("currentEmail");
    window.location.href = "index.html";
}

// UI STATE UPDATE
function checkLoginState() {
    const user = sessionStorage.getItem("currentUser");
    const navAuth = document.getElementById("navAuth");
    if (!navAuth) return;

    if (user) {
        navAuth.innerHTML = `
            <div class="nav-user">
                <div class="nav-user-chip">
                    <i class="fas fa-user-circle"></i> ${user}
                </div>
                <button onclick="logout()" class="btn-logout">Logout</button>
            </div>
        `;
    } else {
        navAuth.innerHTML = `
            <a href="login.html" class="btn-nav-login">Login</a>
            <a href="signup.html" class="btn-nav-signup">Sign Up</a>
        `;
    }
}

// TOAST NOTIFICATION
function showToast(msg, type = "success") {
    const existing = document.getElementById("ct-toast");
    if (existing) existing.remove();

    const toast = document.createElement("div");
    toast.id = "ct-toast";
    toast.style.cssText = `
        position:fixed; top:90px; right:20px; z-index:9999;
        background: ${type === "success" ? "linear-gradient(135deg,#0d7377,#1a3a6e)" : "linear-gradient(135deg,#c0392b,#8e1c1c)"};
        color:white; padding:14px 22px; border-radius:12px; font-size:.9rem;
        box-shadow:0 8px 32px rgba(0,0,0,.25); display:flex; align-items:center; gap:10px;
        font-family:'DM Sans',sans-serif; font-weight:500; max-width:320px;
        animation: toastIn .3s cubic-bezier(.4,0,.2,1);
    `;
    toast.innerHTML = `<i class="fas fa-${type === "success" ? "check-circle" : "exclamation-circle"}"></i> ${msg}`;

    const style = document.createElement('style');
    style.textContent = `@keyframes toastIn { from { opacity:0; transform:translateX(40px); } to { opacity:1; transform:translateX(0); } }`;
    document.head.appendChild(style);
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity .3s'; setTimeout(() => toast.remove(), 300); }, 3500);
}