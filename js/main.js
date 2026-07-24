const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const month = document.getElementById("month").value;
  const interest = document.getElementById("interest").value;
  const amount = document.getElementById("amount").value;

  let r = interest / 12 / 100;

  let emi =
    (amount * r * Math.pow(1 + r, month)) / (Math.pow(1 + r, month) - 1);

  let totalAmount = emi * month;
  let interestPaid = totalAmount - amount;
  //   console.log(emi.toFixed(2));

  Swal.fire({
    title: "EMI CALCULATED SUCCESSFULLY",
    html: `
    <p><b>EMI Amount:</b> ${emi.toFixed(2)}</p>
    <p><b>Total Amount To Pay:</b> ${totalAmount.toFixed(2)}</p>
    <p><b>Interest Amount:</b> ${interestPaid.toFixed(2)}</p>
    
  `,
    
    icon: "success",
  });

  form.reset();
});
