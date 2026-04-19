// =========================================
//  Student Registration Form — script.js
// =========================================

// --- Get all the elements we need ---
const form        = document.getElementById("reg-form");
const formCard    = document.querySelector(".form-card");
const successCard = document.getElementById("success-card");
const successMsg  = document.getElementById("success-msg");
const addrArea    = document.getElementById("address");
const addrCount   = document.getElementById("addr-count");

// =========================================
//  HELPER: Mark a field as VALID
// =========================================
function markValid(fieldGroup) {
  fieldGroup.classList.remove("invalid");
  fieldGroup.classList.add("valid");
}

// =========================================
//  HELPER: Mark a field as INVALID
// =========================================
function markInvalid(fieldGroup) {
  fieldGroup.classList.remove("valid");
  fieldGroup.classList.add("invalid");
}

// =========================================
//  HELPER: Validate one input field
//  Returns true if valid, false if not
// =========================================
function validateField(input) {
  // .field-group is the parent <div> of each input
  const group = input.closest(".field-group");

  // checkValidity() uses the HTML5 attributes:
  // required, type, pattern, min, max, minlength, maxlength
  if (input.checkValidity()) {
    markValid(group);
    return true;
  } else {
    markInvalid(group);
    return false;
  }
}

// =========================================
//  HELPER: Validate ALL fields at once
//  Returns true only if every field is valid
// =========================================
function validateAll() {
  // Collect all inputs, selects, and textareas inside the form
  const fields = form.querySelectorAll("input, select, textarea");
  let allValid = true;

  fields.forEach(function(field) {
    // Skip the optional address textarea (not required)
    if (field.id === "address") return;

    // If any field fails, set allValid to false
    if (!validateField(field)) {
      allValid = false;
    }
  });

  return allValid;
}

// =========================================
//  LIVE VALIDATION: Validate on blur
//  (when user leaves a field)
// =========================================
form.querySelectorAll("input, select").forEach(function(field) {
  field.addEventListener("blur", function() {
    validateField(field);
  });
});

// =========================================
//  LIVE COUNTER: Character count for address
// =========================================
addrArea.addEventListener("input", function() {
  const count = addrArea.value.length;
  addrCount.textContent = count + " / 200 characters";
});

// =========================================
//  AUTO-UPPERCASE: Roll number field
// =========================================
const rollInput = document.getElementById("roll");
rollInput.addEventListener("input", function() {
  // Convert typed text to uppercase automatically
  const pos = rollInput.selectionStart; // save cursor position
  rollInput.value = rollInput.value.toUpperCase();
  rollInput.setSelectionRange(pos, pos); // restore cursor position
});

// =========================================
//  FORM SUBMIT: Validate and show success
// =========================================
form.addEventListener("submit", function(event) {
  // Always prevent the page from reloading on submit
  event.preventDefault();

  // Run full validation
  const isValid = validateAll();

  if (isValid) {
    // Get the student's name for the success message
    const name = document.getElementById("full-name").value.trim();

    // Update and show the success card
    successMsg.textContent = "Welcome, " + name + "! 🎉";
    formCard.classList.add("hidden");
    successCard.classList.remove("hidden");

    // Scroll to the top so user sees the success card
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    // Scroll to the first invalid field so user can fix it
    const firstInvalid = form.querySelector(".field-group.invalid input, .field-group.invalid select");
    if (firstInvalid) {
      firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
      firstInvalid.focus();
    }
  }
});

// =========================================
//  RESET FORM
//  Called when "Reset" button is clicked
// =========================================
function resetForm() {
  form.reset();

  // Remove all valid/invalid visual classes
  form.querySelectorAll(".field-group").forEach(function(group) {
    group.classList.remove("valid", "invalid");
  });

  // Reset the address character counter
  addrCount.textContent = "0 / 200 characters";
}

// =========================================
//  REGISTER ANOTHER STUDENT
//  Called from the success card button
// =========================================
function registerAnother() {
  resetForm();
  successCard.classList.add("hidden");
  formCard.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
