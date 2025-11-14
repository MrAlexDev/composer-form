import { toggleBlockVisibility } from "./toggleBlockVisibility.js";

const messageBox = `<div class="message" role="alert" aria-live="polite">Form failed to submit. Please, try again.</div>`;

const returnOnFormButton = document.querySelector(".success__button");
const successPage = document.querySelector(".success");

async function sendFormOnServer(e, formEl) {
  e.preventDefault();
  const isValidForm = validateFormOnSubmit(formEl);
  const formData = new FormData(formEl);

  if (isValidForm) {
    //   const response = await fetch("sendmail.php", {
    //     method: "POST",
    //     body: formData,
    //   });
    const response = {};
    response.ok = true;
    if (response.ok) {
      // const result = await response.json();
      // alert(result.message);
      showMessageOnSuccess(
        formEl.closest(".form"),
        formEl.closest(".form").nextElementSibling
      );
      formEl.reset();
    } else {
      // alert("Provided mistake!");
      //   How to show only once?
      showMessageOnFail(messageBox, formEl.querySelector('[type="submit"]'));
    }
  } else {
    alert("Add star fields!");
  }
}

if (returnOnFormButton) {
  returnOnFormButton.addEventListener("click", () => {
    const formSection = document.querySelector(".form");
    if (formSection) {
      toggleBlockVisibility(successPage, "add");
      toggleBlockVisibility(formSection, "remove");
      // Scroll to top of form
      formSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

function validateFormOnSubmit(formEl) {
  let isValid = true;
  const reqInputs = document.querySelectorAll("._req");

  reqInputs.forEach((input) => {
    if (!validateFormInput(input)) {
      isValid = false;
    }
  });

  return isValid;
}

function validateFormInput(input) {
  let error = 0;
  if (input.classList.contains("_email")) {
    if (input.value.trim("") === "") {
      addInputError(input);
      return false;
    } else if (emailTest(input)) {
      addInputError(input, "Wrong email format");
      error++;
      return false;
    } else {
      removeInputError(input);
      return true;
    }
  } else {
    if (input.value.trim("") === "") {
      addInputError(input);
      return false;
    } else {
      removeInputError(input);
      return true;
    }
  }
}

function addInputError(input, errorText = "Required field") {
  input.classList.add("_error");
  input.setAttribute("aria-invalid", "true");
  const errorSpan = input.nextElementSibling;
  if (errorSpan && errorSpan.classList.contains("span")) {
    errorSpan.textContent = errorText;
    errorSpan.setAttribute("role", "alert");
    errorSpan.setAttribute("aria-live", "polite");
    // Ensure aria-describedby is set
    const errorId = input.id + "-error";
    errorSpan.id = errorId;
    input.setAttribute("aria-describedby", errorId);
  }
}

function removeInputError(input) {
  input.classList.remove("_error");
  input.removeAttribute("aria-invalid");
  const errorSpan = input.nextElementSibling;
  if (errorSpan && errorSpan.classList.contains("span")) {
    errorSpan.textContent = "";
    errorSpan.removeAttribute("role");
    errorSpan.removeAttribute("aria-live");
    errorSpan.removeAttribute("id");
    input.removeAttribute("aria-describedby");
  }
}

function validateFormOnInput(formEl) {
  const reqInputs = document.querySelectorAll("._req");

  reqInputs.forEach((input) => {
    input.addEventListener("input", () => {
      validateFormInput(input);
    });
  });
}

function emailTest(input) {
  return !/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,8})+$/.test(input.value);
}

function showMessageOnFail(element, placeToInsert) {
  // Remove existing error message if present
  const existingMessage = placeToInsert.parentElement.querySelector(".message");
  if (existingMessage) {
    existingMessage.remove();
  }
  placeToInsert.insertAdjacentHTML("afterend", element);
}

function showMessageOnSuccess(elementToHide, elementToShow) {
  toggleBlockVisibility(elementToHide, "add");
  toggleBlockVisibility(elementToShow, "remove");
}

export { sendFormOnServer, validateFormOnInput };
