// script.js


// ---- Elements you'll probably need (uncomment as you use them) ----
const loginTab = document.getElementById('loginTab');
const signupTab = document.getElementById('signupTab');
const heading = document.getElementById('heading');
const subheading = document.getElementById('subheading');

const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');

const dots = document.querySelectorAll('.dot-indicator');
const prevSlide = document.getElementById('prevSlide');
const nextSlide = document.getElementById('nextSlide');


// ---- TODO 1: Tab switching (Log in / Sign up) ----
// - Add a click listener to loginTab and signupTab
loginTab.addEventListener('click', () => {
    loginTab.classList.add('tab--active');
    signupTab.classList.remove('tab--active');
    heading.textContent = 'Welcome back';
    subheading.textContent = 'Log in to your account';
});

signupTab.addEventListener('click', () => {
    signupTab.classList.add('tab--active');
    loginTab.classList.remove('tab--active');
    heading.textContent = 'Create an account';
    subheading.textContent = 'Sign up for a new account';
});


// ---- TODO 2: Show/hide password ----
togglePassword.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    togglePassword.textContent = type === 'password' ? '👁️' : '🙈'; // Swap emoji
})
// - Add a click listener to togglePassword
// - Flip passwordInput's type between "password" and "text"
// - Optionally swap the eye emoji for a "hide" version


// ---- TODO 3: Form validation on submit ----
// - Listen for the "submit" event on loginForm
// - preventDefault()
// - Check email looks valid + password isn't empty
// - Show an error message (you'll need to add an element for this) or
//   log a success message to the console


// ---- TODO 4: Carousel dots ----
// - Currently only one slide exists in the HTML (data-slide="0")
// - Add click listeners to each dot in "dots"
// - Toggle "dot-indicator--active" so only the clicked dot is active
// - (Stretch) duplicate the .promo-slide markup for slide 1 & 2 with
//   different study-card content, then show/hide slides to match the
//   active dot


// ---- TODO 5 (stretch): Arrow buttons ----
// - Clicking nextSlide/prevSlide should move to the next/previous dot,
//   wrapping around at the ends
