function isLeapYear(year) {
    // A year is a leap year if it is divisible by 4,
    // except for years that are divisible by 100,
    // unless they are also divisible by 400.
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

module.exports = { isLeapYear };
