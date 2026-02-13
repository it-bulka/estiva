export const subscribe = () => {
  const form = document.querySelector(".subscribe");
  const input = form.querySelector(".subscribe__input");
  const button = form.querySelector("#subscribe");

  const result = document.querySelector(".subscribe__result");

  button.addEventListener("click", (e) => {
    e.preventDefault();
    const email = input.value.trim();

    if (!email) {
      showError(form, input, result, "Please enter your email.")
      return;
    }

    if (!isValidEmail(email)) {
      showError(form, input, result, "Please enter a valid email address.")
      return;
    }

    // fetch('/subscribe', { method: 'POST', body: JSON.stringify({ email }) })

    showSuccess(input, result, email);
  });

  input.addEventListener("input", () => {
    if (result.innerText) {
      form.style.borderColor = "white";
      removeResult(result)
    }
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(formEl, inputEl,errEl, errText) {
  errEl.classList.add("error");
  errEl.innerText = errText || "Error";

  formEl.style.borderColor = "red";
  inputEl.focus();
}

function showSuccess(inputEl, successEl, email) {
  successEl.classList.add("success");
  successEl.innerText = "Thank you for subscribing!";
  console.log("Email is valid:", email);

  inputEl.value = "";
}

function removeResult(result) {
  result.classList.remove("error");
  result.classList.remove("success");
  result.innerText = '';
}