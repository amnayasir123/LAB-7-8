// PART E: CONTACT FORM VALIDATION (contact.html)
// - On submit: preventDefault, check every required field.
// - Show a specific message in the feedback div and add is-invalid.
// - Move focus to the first invalid field.
// - Clear errors as the visitor corrects a field (input event).
// - When valid: show "Thanks, <first name>! ..." in #confirmBox using
//   textContent, remove d-none, and reset the form. No alert().


// Selects the form and confirmation message.
const contactForm = document.querySelector("#contactForm");
const confirmBox = document.querySelector("#confirmBox");

// Selects all form fields.
const firstName = document.querySelector("#firstName");
const email = document.querySelector("#email");
const message = document.querySelector("#message");
const consent = document.querySelector("#consent");

// Shows an error message for a field.
function showError(field, feedbackId, errorMessage) {
  field.classList.add("is-invalid");
  document.querySelector(feedbackId).textContent = errorMessage;
}

// Clears an error message from a field.
function clearError(field, feedbackId) {
  field.classList.remove("is-invalid");
  document.querySelector(feedbackId).textContent = "";
}

// Checks the first name.
function validateFirstName() {
  clearError(firstName, "#firstNameFeedback");

  if (firstName.value.trim() === "") {
    showError(firstName, "#firstNameFeedback", "Please enter your first name.");
    return false;
  }

  return true;
}

// Checks the email.
function validateEmail() {
  clearError(email, "#emailFeedback");

  if (email.value.trim() === "") {
    showError(email, "#emailFeedback", "Please enter your email address.");
    return false;
  } else if (!email.validity.valid) {
    showError(email, "#emailFeedback", "Please enter a valid email address.");
    return false;
  }

  return true;
}

// Checks the message.
function validateMessage() {
  clearError(message, "#messageFeedback");

  if (message.value.trim().length < 10) {
    showError(message, "#messageFeedback", "Your message must be at least 10 characters.");
    return false;
  }

  return true;
}

// Checks the consent checkbox
function validateConsent() {
  clearError(consent, "#consentFeedback");

  if (!consent.checked) {
    showError(consent, "#consentFeedback", "Please agree to be contacted.");
    return false;
  }

  return true;
}

// Clears errors as the visitor corrects each field.
firstName.addEventListener("input", validateFirstName);
email.addEventListener("input", validateEmail);
message.addEventListener("input", validateMessage);
consent.addEventListener("change", validateConsent);

// Checks every field when the form is submitted.
contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const firstNameValid = validateFirstName();
  const emailValid = validateEmail();
  const messageValid = validateMessage();
  const consentValid = validateConsent();

  // Moves focus to the first field with an error.
  if (!firstNameValid) {
    firstName.focus();
  } else if (!emailValid) {
    email.focus();
  } else if (!messageValid) {
    message.focus();
  } else if (!consentValid) {
    consent.focus();
  }

  // Stops if any field is invalid.
  if (!firstNameValid || !emailValid || !messageValid || !consentValid) {
    confirmBox.classList.add("d-none");
    return;
  }

  // Shows a success message when everything is correct
  confirmBox.textContent = `Thanks, ${firstName.value.trim()}! Your message has been submitted successfully.`;
  confirmBox.classList.remove("d-none");

  // Resets the form!
  contactForm.reset();
});
