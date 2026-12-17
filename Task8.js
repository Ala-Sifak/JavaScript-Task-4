
let units;
let bill;

for (let i = 1; i <= 10; i++) {

    units = Math.floor(Math.random() * 101) ;

    if (units <= 30) {
        bill = units * 10;
    }
    else if (units <= 60) {
        bill = units * 15;
    }
    else {
        bill = units * 20;
    }

    console.log("Customer " + i);
    console.log("Units: " + units);
    console.log("Bill: Rs. " + bill);

}
