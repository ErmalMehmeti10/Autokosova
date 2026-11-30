
const container = document.getElementById("container");

const registerButton = document.getElementById("register");
const loginButton = document.getElementById("login");

registerButton.addEventListener("click", () => {
    container.classList.add("active");
});

loginButton.addEventListener("click", () => {
    container.classList.remove("active");
});
function togglePassword(id, icon) {
    const password = document.getElementById(id);

    if (password.type === "password") {
        password.type = "text";
        icon.textContent = "🙈";
    } else {
        password.type = "password";
        icon.textContent = "👁";
    }
}
