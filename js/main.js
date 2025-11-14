// BLOCK HIDDEN --- start

import { toggleBlockVisibility } from "./modules/toggleBlockVisibility.js";

import {
  uploadAndDropFiles,
  removeFileOnClick,
} from "./modules/uploadFiles.js";

import { sendFormOnServer, validateFormOnInput } from "./modules/validation.js";

document.addEventListener("DOMContentLoaded", () => {
  const pdfTypeEl = document.querySelector("#pdfType");
  const printableOptionsEl = document.querySelector(".form__row--select");
  const radioGroupEl = document.querySelector(".form__row-item--group");

  radioGroupEl.addEventListener("change", (e) => {
    const target = e.target;
    // console.log(target);
    if (target.name === "tempType" && target === pdfTypeEl) {
      toggleBlockVisibility(printableOptionsEl, "remove");
    } else {
      toggleBlockVisibility(printableOptionsEl, "add");
    }
  });

  // ----------------------------------------------
  const dropAreaEl = document.querySelector(".drag-area");
  const filesListEl = document.getElementById("files-list");

  uploadAndDropFiles(dropAreaEl, filesListEl);
  removeFileOnClick(filesListEl, "close");

  // ----------------------------------------------

  const form = document.getElementById("form");
  form.addEventListener("submit", (e) => sendFormOnServer(e, form));
  validateFormOnInput(form);
});
