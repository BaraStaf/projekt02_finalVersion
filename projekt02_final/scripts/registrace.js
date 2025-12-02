/* ---------- REGISTRAČNÍ FORMULÁŘ ---------- */
const formContainer = document.querySelector(".form-container");
const password = document.getElementById("password");
const passwordConfirm = document.getElementById("password-confirm");

if (formContainer && password && passwordConfirm) {
  function resetClasses() {
    password.classList.remove("input-default", "input-error", "input-success");
    passwordConfirm.classList.remove(
      "input-default",
      "input-error",
      "input-success"
    );
  }

  function passwordsCheck() {
    resetClasses();

    // obě pole prázdná
    if (password.value === "" && passwordConfirm.value === "") {
      password.classList.add("input-default");
      passwordConfirm.classList.add("input-default");
      return;
    }

    // jedno prázdné, druhé vyplněné
    if (
      (password.value === "" && passwordConfirm.value !== "") ||
      (password.value !== "" && passwordConfirm.value === "")
    ) {
      password.classList.add("input-error");
      passwordConfirm.classList.add("input-error");
      return;
    }

    // shodují se
    if (password.value === passwordConfirm.value) {
      password.classList.add("input-success");
      passwordConfirm.classList.add("input-success");
    } else {
      // neshodují se
      password.classList.add("input-error");
      passwordConfirm.classList.add("input-error");
    }
  }

  password.addEventListener("input", passwordsCheck);
  passwordConfirm.addEventListener("input", passwordsCheck);
  passwordsCheck();

  formContainer.addEventListener("submit", function (e) {
    if (password.value !== passwordConfirm.value) {
      e.preventDefault();
      alert("Hesla se neshodují!");
    }
  });
}
