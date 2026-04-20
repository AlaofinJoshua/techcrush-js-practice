function formatName(firstName, lastName) {
    let lastTrimmed = lastName.trim().toUpperCase();
    let firstTrimmed = firstName.trim().toLowerCase();
    let trimmed = firstTrimmed.charAt(0).toUpperCase() + firstTrimmed.slice(1);
    return lastTrimmed + ", " + trimmed;
}
console.log(formatName('  esther ', ' ogbu ')); 
