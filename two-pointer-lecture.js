// const sol = (arr) => {
//     if (arr.length <= 1)
//         return arr.length;

//     let i = 0;
//     for (let j=1; j<arr.length; j++) {
//         if (arr[j] === arr[j-1]) {
//             continue;
//         }
//         i++;
//         arr[i] = arr[j];
//     }

//     return i+1;
// }


const squaresOfSortedArray = (arr) => {
    
    let i = 0, j = arr.length-1;
    let newArr = new Array(arr.length);
    let k = arr.length-1;

    while (i <= j) {
        if (Math.abs(arr[i]) > Math.abs(arr[j])) {
            newArr[k--] = arr[i]*arr[i];
            i++;
        } else {
            newArr[k--] = arr[j]*arr[j];
            j--;
        }
        console.log(newArr);
    }
    
    return newArr;
}


console.log(squaresOfSortedArray([-3,-1,0,2,3,4]));


