// =====================================
// FARMWISE REGISTRATION SYSTEM
// =====================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

  registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const inputs = registerForm.querySelectorAll("input");

    const username = inputs[0].value.trim();
    const firstName = inputs[1].value.trim();
    const lastName = inputs[2].value.trim();
    const email = inputs[3].value.trim().toLowerCase();
    const password = inputs[4].value;

    const message = document.getElementById("registerMessage");

    // Check existing accounts
    let accounts = JSON.parse(localStorage.getItem("farmwiseAccounts")) || [];

    // Check if email already exists
    const existingAccount = accounts.find(account => account.email === email);

    if (existingAccount) {
      message.textContent = "This email is already registered. Please log in.";
      return;
    }

    // Save new account
    const newAccount = {
      username: username,
      firstName: firstName,
      lastName: lastName,
      email: email,
      password: password
    };

    accounts.push(newAccount);

    localStorage.setItem("farmwiseAccounts", JSON.stringify(accounts));

    message.textContent = "Account created successfully! Redirecting to login...";

    registerForm.reset();

    // Go to login page
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);

  });

}


// =====================================
// FARMWISE LOGIN SYSTEM
// =====================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

  loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = loginForm.querySelector('input[type="email"]').value.trim().toLowerCase();
    const password = loginForm.querySelector('input[type="password"]').value;

    const message = document.getElementById("loginMessage");

    // Get registered accounts
    const accounts = JSON.parse(localStorage.getItem("farmwiseAccounts")) || [];

    // Find matching account
    const user = accounts.find(account =>
      account.email === email && account.password === password
    );

    if (!user) {
      message.textContent = "Incorrect email or password. Please try again.";
      return;
    }

    // Save logged-in user
    localStorage.setItem("farmwiseCurrentUser", JSON.stringify(user));

    message.textContent = "Login successful! Welcome to FarmWise!";

    // Open dashboard
    setTimeout(() => {
      window.location.href = "pages/home.html";
    }, 1000);

  });

}


// =====================================
// GOOGLE LOGIN DEMO
// =====================================

const googleButton = document.getElementById("googleDemo");

if (googleButton) {

  googleButton.addEventListener("click", function() {

    document.getElementById("registerMessage").textContent =
      "Google sign-in requires Firebase Authentication and Google OAuth setup.";

  });

}

