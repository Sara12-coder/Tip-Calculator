function calculateTip() {
  let bill = document.getElementById("billAmount").value;
  let service = document.getElementById("serviceQuality").value;
  let people = document.getElementById("peopleCount").value;

  if (bill === "" || people === "" || people <= 0) {
    alert("Please enter valid inputs");
    return;
  }

  let tip = bill * service;
  let total = parseFloat(bill) + tip;
  let perPerson = total / people;

  let resultDiv = document.getElementById("result");

  resultDiv.innerHTML =
    `Tip: ₹${tip.toFixed(2)} <br>
     Total: ₹${total.toFixed(2)} <br>
     Per Person: ₹${perPerson.toFixed(2)}`;

  // Restart animation
  resultDiv.style.animation = "none";
  resultDiv.offsetHeight; // trigger reflow
  resultDiv.style.animation = "pop 0.4s ease";
}