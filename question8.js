function gradeScore(score) {
    if (score >= 70) {
        return 'A';
    } else if (score >= 60) {
        return 'B';
    } else if (score >= 50) {
        return 'C';
    } else if (score >= 40) {
        return 'D';
    } else {
        return 'F';
    }
}

console.log("Score 85:", gradeScore(85)); 
console.log("Score 62:", gradeScore(62)); 
console.log("Score 45:", gradeScore(45)); 
console.log("Score 30:", gradeScore(30)); 