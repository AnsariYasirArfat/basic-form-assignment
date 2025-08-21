let jsonData = [
  {
    key: "user_name",
    label: "Name",
    type: "text",
    maxLength: "50",
  },
  {
    key: "mobile_no",
    label: "Mobile number",
    type: "mobile_number",
  },
  {
    key: "email",
    label: "Email",
    type: "email",
  },
];

const newForm = document.createElement("form");

for (let i = 0; i < jsonData.length; i++) {
  let divElement = document.createElement("div");
  let inputElement = document.createElement("input");
  let inputLabel = document.createElement("label");

  inputLabel.textContent = jsonData[i].label;
  inputLabel.setAttribute("for", jsonData[i].key);

  inputElement.setAttribute("type", jsonData[i].type);
  inputElement.setAttribute("id", jsonData[i].key);

  divElement.appendChild(inputLabel);
  divElement.appendChild(inputElement);

  newForm.appendChild(divElement);
}

let newButton = document.createElement("button");
newButton.setAttribute("type", "submit");
newButton.innerHTML = "Submit";
newForm.appendChild(newButton);

newForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let isValid = true;
  let missedFields = [];

  for (let i = 0; i < jsonData.length; i++) {
    const field = document.getElementById(jsonData[i].key);
    const value = field.value.trim();
    if (!value) {
      isValid = false;
      missedFields.push(jsonData[i].label);
    }
  }

  if (isValid) {
    alert("Submitted successfully");
  } else {
    alert("Please fill out: " + missedFields.join(", "));
  }
});

document.body.appendChild(newForm);
