function mergeSort2(arr){
    if(arr.length < 2) return arr;
    const half = Math.floor(arr.length / 2);
    let leftHalf = arr.slice(0, half);
    let rightHalf = arr.slice(half);

    if(leftHalf.length > 1) leftHalf = mergeSort(leftHalf);
    if(rightHalf.length > 1) rightHalf = mergeSort(rightHalf);

    let i = 0;
    let j = 0;
    const merged = []; 
    while(i < leftHalf.length || j < rightHalf.length){ 
        const a1 = leftHalf[i];
        const a2 = rightHalf[j];
        if(a1 <= a2 || a2 === undefined) {
            merged.push(a1);
            i += 1;
        } else {
            merged.push(a2);
            j += 1;
        }
    }
    return merged;
}

function mergeSort(arr) {
    const division = divideArray(arr);
    if(division.length === 1) return arr;
    let [leftHalf, rightHalf] = division;

    if(leftHalf.length > 1) leftHalf = mergeSort(leftHalf);
    if(rightHalf.length > 1) rightHalf = mergeSort(rightHalf);

    return merge(leftHalf, rightHalf);
}

function divideArray(arr){
    if(arr.length < 2) return [arr];
    const half = Math.floor(arr.length / 2);
    const firstHalf = arr.slice(0, half);
    const secondHalf = arr.slice(half);
    return [firstHalf, secondHalf]
}

function merge(arr1, arr2){
    if(arr1.length === 0 || arr2.length === 0) {
        throw new Error("Arrays in merge must not be empty")
    }
    let i = 0;
    let j = 0;
    const merged = []; 
    while(i < arr1.length || j < arr2.length){ 
        const a1 = arr1[i];
        const a2 = arr2[j];
        if(a1 <= a2 || a2 === undefined) {
            merged.push(a1);
            i += 1;
        } else {
            merged.push(a2);
            j += 1;
        }
    }
    return merged;
}

console.log(mergeSort([]));
console.log(mergeSort([73]));
console.log(mergeSort([1, 2, 3, 4, 5]));
console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
console.log(mergeSort([105, 79, 100, 110]));

console.log(mergeSort2([]));
console.log(mergeSort2([73]));
console.log(mergeSort2([1, 2, 3, 4, 5]));
console.log(mergeSort2([3, 2, 1, 13, 8, 5, 0, 1]));
console.log(mergeSort2([105, 79, 100, 110]));