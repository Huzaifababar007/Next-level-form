const daysSelect = document.getElementById("days");
const timeSlotSection = document.getElementById("timeSlots");

daysSelect.addEventListener("change", function () {
  if (this.value !== "") {
    timeSlotSection.style.display = "block";
  } else {
    timeSlotSection.style.display = "none";
  }
});

let form = document.getElementById("myForm");
let formData = {};

form.onsubmit = function (event) {
  event.preventDefault();

  const firstName = document.getElementById("firstname").value.trim();
  const lastName = document.getElementById("lastname").value.trim();
  const age = document.getElementById("age").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const day = document.getElementById("days").value;
  const slot = document.getElementById("slot").value;

  const gameRadio = document.querySelector('input[name="game"]:checked');
  const game = gameRadio ? gameRadio.id : "None";

  const hobbyBoxes = document.querySelectorAll('input[name="hobby"]:checked');
  const hobbies =
    Array.from(hobbyBoxes)
      .map((h) => h.value)
      .join(", ") || "None";

  if (
    firstName === "" ||
    lastName === "" ||
    age === "" ||
    email === "" ||
    phone === ""
  ) {
    alert("Please fill in all mandatory fields marked with *.");
    return;
  }

  if (isNaN(age) || age <= 0 || age > 100) {
    alert("Please enter a valid age between 1 and 100.");
    return;
  }

  let emailIsValid = email.indexOf("@") > -1 && email.indexOf(".") > -1;
  if (!emailIsValid) {
    alert("Please enter a valid email address.");
    return;
  }

  let phoneIsValid = true;
  for (let i = 0; i < phone.length; i++) {
    let c = phone[i];
    if (!(c >= "0" && c <= "9") && c !== "+") {
      phoneIsValid = false;
      break;
    }
  }

  if (phone.length < 10 || phone.length > 15) {
    phoneIsValid = false;
  }

  if (!phoneIsValid) {
    alert(
      "Please enter a valid phone number (digits only, 10 to 15 characters)."
    );
    return;
  }

  if (day !== "" && slot === "") {
    alert("Please select a time slot for the chosen day.");
    return;
  }
  formData = {
    firstName,
    lastName,
    age,
    email,
    phone,
    game,
    hobbies,
    day,
    slot,
  };

  const summaryHtml = `
    <h3>Please Confirm Your Details</h3>
    <p><strong>First Name:</strong> ${firstName}</p>
    <p><strong>Last Name:</strong> ${lastName}</p>
    <p><strong>Age:</strong> ${age}</p>
    <p><strong>Favorite Game:</strong> ${game}</p>
    <p><strong>Hobbies:</strong> ${hobbies}</p>
    <p><strong>Availability Day:</strong> ${day}</p>
    <p><strong>Time Slot:</strong> ${slot || "Not selected"}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
  `;

  document.getElementById("summaryContent").innerHTML = summaryHtml;
  document.getElementById("summaryPopup").style.display = "block";
};

document.getElementById("editBtn").addEventListener("click", function () {
  document.getElementById("summaryPopup").style.display = "none";
});

document.getElementById("confirmBtn").addEventListener("click", function () {
  document.getElementById("summaryPopup").style.display = "none";
  fetch("http://localhost:5000/api/form", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.success) {
        alert(
          `✅ Your Next Level form is successfully submitted! Form ID: ${data.id}`
        );
        form.reset();
        document.getElementById("timeSlots").style.display = "none";
      } else {
        alert("❌ Submission failed: " + data.message);
      }
    })
    .catch((err) => {
      console.error("Error:", err);
      alert("❌ Network or server error occurred.");
    });
});
