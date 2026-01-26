const arr = [1,4,2,5,3];


const secondMax = (arr) => {
    let max = Number.NEGATIVE_INFINITY, sMax = Number.NEGATIVE_INFINITY;

    arr.forEach(element => {
        if (element > max) {
            sMax = max;
            max = element;
        } else if (element > sMax) {
            sMax = element;
        }
    });

    return sMax;
}

// console.log(secondMax(arr));


const arr2 = [0,1,0,3,12];

const moveZeros = (arr) => {
    // let offset = 0;
    // for (let i =0; i<arr.length; i++) {
    //     if (arr[i] === 0)
    //         offset++;
    //     else {
    //         arr[i-offset] = arr[i];
    //     }
    // }

    // for (let i = arr.length - offset; i<arr.length; i++) {
    //     arr[i] = 0;
    // }

    let i =0, j =0;
    while (j < arr.length) {
        if (arr[j] !== 0) {
            arr[i++] = arr[j]; 
        }
        j++;
    }
    while (i < arr.length) {
        arr[i++] = 0;
    }

    return arr;
}

// console.log(moveZeros(arr2));


// Find Max sum of a subarray from the given array

const maxSumSubarray = (arr) => {
    let cs = 0, ms = Number.NEGATIVE_INFINITY;
    
    for(let i=0; i<arr.length; i++) {
        cs += arr[i];
        ms = Math.max(ms, cs)
        if (cs <= 0)
            cs = 0
    }
    return ms;
}

// console.log(maxSumSubarray([-2,1,-3,4,-1,2,1,-5,4]));


// Find Max sum of a subarray from the given array

const maxSumSubarrayReturnArr = (arr) => {
    let cs = 0, ms = Number.NEGATIVE_INFINITY;
    let i=0, fixI = 0, fixJ = 0;

    for(let j=0; j<arr.length; j++) {
        cs += arr[j];
        
        if (cs > ms) {
            ms = cs;
            fixI = i;
            fixJ = j;
            console.log(i, j)
        }

        if (cs <= 0){
            cs = 0;
            i = j+1;
        }

    }

    return arr.slice(fixI, fixJ + 1);
}

// console.log(maxSumSubarrayReturnArr([-2,1,-3,4,-1,2,1,-5,4]));


const bestTimeToBuySellStock = (arr) => {
    let i = 0, ms = 0, buy = Number.POSITIVE_INFINITY;

    while (i < arr.length) {
        buy = Math.min(buy, arr[i]);
        ms = Math.max(ms, arr[i] - buy);
        i++;
    }

    return ms;
}

console.log(bestTimeToBuySellStock([7,1,5,3,6,4]));
