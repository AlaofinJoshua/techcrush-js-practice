function gradeScore(score) {
    if (score >= 70) return 'A';
    else if (score >= 60) return 'B';
    else if (score >= 50) return 'C';
    else if (score >= 40) return 'D';
    else return 'F';
}

// 2. Define the summarizeStudent function
function summarizeStudent(students) {
    return students.map(function(student) {
        let grade = gradeScore(student.score);
        return student.name + " scored " + student.score + " — Grade: " + grade;
    });
}

const classList = [
    { name: "Amara", score: 88 },
    { name: "Joshua", score: 62 },
    { name: "Esther", score: 35 }
];

const summaries = summarizeStudent(classList);
console.log(summaries); 