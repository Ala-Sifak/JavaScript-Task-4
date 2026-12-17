for (let a = 1; a <= 100; a++) {
    if (a <= 25){
        console.log(a + " - Low Range");
    }else if (a <= 50) {
        console.log(a + " - Medium Range");
    }else if (a <= 75) {
        console.log(a + " - High Range");
    }else {
        console.log(a + " - Very High Range");
    }
}