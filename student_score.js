const studentsList = [
    {name: 'Phương', score: 8},
    {name: 'Hậu', score: 9},
    {name: 'Hiền', score: 5},
    {name: 'Chi', score: 6},
    {name: 'Khanh', score: 10},
]

function getAboveThreshold(students, threshold){
    return students.filter(student => student.score > threshold);
}

function getAverageScore(students){
    if (students.length == 0){
        return 0;
    }
    else {
        const total = students.reduce((sum, student) => sum + student.score, 0);
        // const result = total/(students.length);
        // return result;
        return total/(students.length);
    }
}


console.log (getAboveThreshold(studentsList, 5));
console.log (getAverageScore([]));
console.log (getAverageScore(studentsList));