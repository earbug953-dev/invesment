function cal() {
    // get selected radio button
    const selectedPayment = document.querySelector('input[name="payment"]:checked');

    if (!selectedPayment) {
        document.querySelector(".he").style.display = "flex";
        $(".he").fadeOut(3000);
        return;
    }

    if (selectedPayment.value === "xrp") {
        document.getElementById("depo").style.display = "none";
        document.querySelector(".depoo").style.display = "block";
    } else {
        alert("Only XRP is supported for now");
    }
}






function copyToClipboard() {
  const text = document.getElementById("myText").value;

  navigator.clipboard.writeText(text).then(() => {
    alert("Copied to clipboard!");
  }).catch(err => {
    console.error("Failed to copy:", err);
  });
}



