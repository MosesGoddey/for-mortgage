document.getElementById("mortgage-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const amount = parseFloat(document.getElementById("amount").value);
  const term = parseInt(document.getElementById("term").value);
  const rate = parseFloat(document.getElementById("rate").value) / 100;
  const type = document.querySelector('input[name="type"]:checked').value;

  const months = term * 12;
  const monthlyRate = rate / 12;

  let monthlyRepayment = 0;
  let totalRepayment = 0;

  if (type === "repayment") {
    // Formula for monthly repayment
    monthlyRepayment = (amount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
    totalRepayment = monthlyRepayment * months;
  } else {
    // Interest-only monthly payment
    monthlyRepayment = amount * monthlyRate;
    totalRepayment = (monthlyRepayment * months) + amount;
  }

  // Format to GBP currency
  document.getElementById("monthly-repayment").textContent = `£${monthlyRepayment.toFixed(2)}`;
  document.getElementById("total-repayment").textContent = `£${totalRepayment.toFixed(2)}`;
});
