let evenTotal = 0;
let oddTotal = 0;

for (let a = 1; a <= 100; a++){
    if (a % 2 == 0 ){
        evenTotal++;
    } else{
        oddTotal++;      
    }
}

console.log("Even Total Count " + evenTotal);
console.log("Odd Toatal Count " + oddTotal);

