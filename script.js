document.addEventListener("DOMContentLoaded", function () {

  const envelope = document.getElementById("envelope");
  const button = document.getElementById("toggle");

  // Open / Close using button
  button.addEventListener("click", function () {
    if (envelope.classList.contains("open")) {
      envelope.classList.remove("open");
      envelope.classList.add("close");
    } else {
      envelope.classList.remove("close");
      envelope.classList.add("open");
    }
  });

  // Open / Close when envelope is clicked
  envelope.addEventListener("click", function () {
    if (envelope.classList.contains("open")) {
      envelope.classList.remove("open");
      envelope.classList.add("close");
    } else {
      envelope.classList.remove("close");
      envelope.classList.add("open");
    }
  });

});