
let amount;

for (let a = 1; a <= 10; a++) {

    amount = Math.floor(Math.random() * 100001);

    if (amount == 0) {
        console.log("Transaction " + a + " - Rs. " + amount + " - Invalid Amount");
    }
    else if (amount <= 50000) {
        console.log("Transaction " + a + " - Rs. " + amount + " - Withdrawal Allowed");
    }
    else {
        console.log("Transaction " + a + " - Rs. " + amount + " - Limit Exceeded");
    }

}
