// Function to check if a number is positive, negative, or zero
function checkPositiveNegative() {
    let num = Number(document.getElementById("posNegNum").value);

    if (isNaN(num)) {
        document.getElementById("posNegResult").innerText = "Invalid input";
        return;
    }

    if (num > 0) {
        document.getElementById("posNegResult").innerText = "Positive";
    } else if (num < 0) {
        document.getElementById("posNegResult").innerText = "Negative";
    } else {
        document.getElementById("posNegResult").innerText = "Zero";
    }
}

// Function to check if a number is even or odd
function checkEvenOddNumber() {
    let num = Number(document.getElementById("evenOddNum").value);

    if (isNaN(num)) {
        document.getElementById("evenOddResult").innerText = "Invalid input";
        return;
    }

    if (num % 2 === 0) {
        document.getElementById("evenOddResult").innerText = "Even";
    } else {
        document.getElementById("evenOddResult").innerText = "Odd";
    }
}

// Function to compare two numbers and determine the larger one
function compareNumbers() {
    let num1 = Number(document.getElementById("compareNum1").value);
    let num2 = Number(document.getElementById("compareNum2").value);

    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("compareResult").innerText = "Invalid input";
        return;
    }

    if (num1 > num2) {
        document.getElementById("compareResult").innerText = num1 + " is larger";
    } else if (num2 > num1) {
        document.getElementById("compareResult").innerText = num2 + " is larger";
    } else {
        document.getElementById("compareResult").innerText = "Both numbers are equal";
    }
}

// Function to check loose equality between two values
function checkEqualLoose() {
    let val1 = document.getElementById("eqVal1").value;
    let val2 = document.getElementById("eqVal2").value;

    if (val1 == val2) {
        document.getElementById("eqResult").innerText = "Values are equal (==)";
    } else {
        document.getElementById("eqResult").innerText = "Values are NOT equal (==)";
    }
}

// Function to check strict equality between two values
function checkEqualStrict() {
    let val1 = document.getElementById("strictVal1").value;
    let val2 = document.getElementById("strictVal2").value;

    if (val1 === val2) {
        document.getElementById("strictResult").innerText = "Values are equal (===)";
    } else {
        document.getElementById("strictResult").innerText = "Values are NOT equal (===)";
    }
}

// Function to check if a number is divisible by 5
function checkDivisibleByFive() {
    let num = Number(document.getElementById("div5Num").value);

    if (isNaN(num)) {
        document.getElementById("div5Result").innerText = "Invalid input";
        return;
    }

    if (num % 5 === 0) {
        document.getElementById("div5Result").innerText = "Divisible by 5";
    } else {
        document.getElementById("div5Result").innerText = "Not divisible by 5";
    }
}

// Function to check if a number is divisible by both 3 and 5
function checkDivisibleByThreeAndFive() {
    let num = Number(document.getElementById("div35Num").value);

    if (isNaN(num)) {
        document.getElementById("div35Result").innerText = "Invalid input";
        return;
    }

    if (num % 3 === 0 && num % 5 === 0) {
        document.getElementById("div35Result").innerText = "Divisible by both 3 and 5";
    } else {
        document.getElementById("div35Result").innerText = "Not divisible by both 3 and 5";
    }
}

// Function to find the largest among three numbers
function findLargest() {
    let n1 = Number(document.getElementById("largeNum1").value);
    let n2 = Number(document.getElementById("largeNum2").value);
    let n3 = Number(document.getElementById("largeNum3").value);

    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
        document.getElementById("largestResult").innerText = "Invalid input";
        return;
    }

    let largest = n1;

    if (n2 > largest) largest = n2;
    if (n3 > largest) largest = n3;

    document.getElementById("largestResult").innerText = largest;
}

// Function to check if a year is a leap year
function checkLeapYear() {
    let year = Number(document.getElementById("leapYearInput").value);

    if (isNaN(year) || year <= 0) {
        document.getElementById("leapYearResult").innerText = "Invalid year";
        return;
    }

    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        document.getElementById("leapYearResult").innerText = year + " is a Leap Year";
    } else {
        document.getElementById("leapYearResult").innerText = year + " is NOT a Leap Year";
    }
}

// Function to check if a number is within the range of 10 to 50
function checkRange() {
    let num = Number(document.getElementById("rangeNum").value);

    if (isNaN(num)) {
        document.getElementById("rangeResult").innerText = "Invalid input";
        return;
    }

    if (num >= 10 && num <= 50) {
        document.getElementById("rangeResult").innerText = "Number is between 10 and 50";
    } else {
        document.getElementById("rangeResult").innerText = "Number is NOT between 10 and 50";
    }
}









