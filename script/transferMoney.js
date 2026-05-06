document.getElementById("transfer-btn").addEventListener("click", function () {

    const recipientNumber = getValueFromInput("transfer-number");
    if (recipientNumber.length != 11) {
        alert("Invalid recipient number");
        return;
    }

    const transferAmount = getValueFromInput("transfer-amount");
    if (!transferAmount || Number(transferAmount) <= 0) {
        alert("Please enter a valid amount");
        return;
    }

    const currentBalance = getBalance();

    const fee = Math.ceil(Number(transferAmount) * 0.015);
    const totalDeduction = Number(transferAmount) + fee;

    const newBalance = currentBalance - totalDeduction;

    if (newBalance < 0) {
        alert("Insufficient balance");
        return;
    }

    const pin = getValueFromInput("transfer-pin");
    if (pin === "1234") {
        alert(`Transfer successful!\nSent: $${transferAmount}\nFee: $${fee}\nTo: ${recipientNumber}\nAt: ${new Date().toLocaleString()}`);
        setBalance(newBalance);
    } else {
        alert("Invalid Pin");
        return;
    }

});