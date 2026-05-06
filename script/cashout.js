document.getElementById("withdraw-btn").addEventListener("click", function () {

    const cashoutNumber = getValueFromInput("cashout-number")
    if (cashoutNumber.length != 11) {
        alert("Invalid Agent Number");
        return;
    }

    const cashoutAmount = getValueFromInput("cashout-amount");

    const CurrentBalance = getBalance();

    const newBalance = CurrentBalance - Number(cashoutAmount)

    if (newBalance < 0) {
        alert("Invalid amount");
        return;
    }

    const pin = getValueFromInput("cashout-pin");
    if (pin === "1234") {
        alert("Cashout successful");
        console.log("new balance", newBalance);
        setBalance(newBalance);
    }
    else {
        alert("Invalid Pin");
        return
    }

})