let marks;

for (let a = 1; a <= 10; a++){

    marks = Math.floor(Math.random() * 101);

    if (marks >= 75){
        console.log("Student " + a + " - Marks" + marks + " - Distinction");  
    }else if (marks < 50){
        console.log("Student " + a + " - Marks" + marks + " - Fill");
    }else {
        console.log("Student " + a + " - Marks: " + marks + " - Pass");
    }
}