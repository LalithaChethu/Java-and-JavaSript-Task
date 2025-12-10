function findDuplicates(arr) {
    let count = {};
    let duplicates = [];

    for (let num of arr) {
        count[num] = (count[num] || 0) + 1;
    }

    for (let key in count) {
        if (count[key] > 1) {
            duplicates.push(key);
        }
    }

    return duplicates;
}
console.log(findDuplicates([1, 2, 3, 2, 4, 5, 3, 6]));  