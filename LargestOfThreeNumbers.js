function largestOfThree(a, b, c) {
    let largest = (a > b) 
                    ? (a > c ? a : c) 
                    : (b > c ? b : c);
    return largest;
}

console.log(largestOfThree(12, 4, 7));