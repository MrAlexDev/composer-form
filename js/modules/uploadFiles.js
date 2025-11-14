function handleFiles(selectedFiles, filesList, maxFiles = 10) {
  const existingFiles = filesList.querySelectorAll("li").length;
  const totalFiles = existingFiles + selectedFiles.length;

  if (totalFiles > maxFiles) {
    alert(`Maximum ${maxFiles} files. Uploaded ${totalFiles}. `);
    return;
  }

  [...selectedFiles].forEach((file) => {
    if (file.size > 1024 * 1024 * 1024) {
      alert("Max 1 Gb.");
      return;
    }
    filesList.insertAdjacentHTML(
      "beforeend",
      `
      <li>
        <span>${file.name}</span>
        <button class="close" type="button"></button>
      </li>
    `
    );
  });
}

function uploadAndDropFiles(dropArea, filesList) {
  const buttonFile = dropArea.querySelector("button");
  const inputFile = dropArea.querySelector("input");

  buttonFile.addEventListener("click", () => inputFile.click());

  inputFile.addEventListener("change", function () {
    handleFiles(this.files, filesList);
  });

  ["dragover", "dragleave", "drop"].forEach((eventName) => {
    dropArea.addEventListener(eventName, (e) => {
      e.preventDefault();

      if (eventName === "drop") {
        handleFiles(e.dataTransfer.files, filesList);
      }
    });
  });
}

function removeFileOnClick(filesList, elClassName) {
  filesList.addEventListener("click", (e) => {
    if (e.target.classList.contains(elClassName)) {
      e.target.parentElement.remove();
    }
  });
}

export { uploadAndDropFiles, removeFileOnClick };
