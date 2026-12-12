// const sum = (a,b) => {
//     return a+b;
// }

// module.exports = sum;

// function myfunction(input) {
//     if(input !== "number"){
//         throw new Error("Invalid input: not a number");
//     }
// }

// module.exports = myfunction;

function fetchData(callback) {
    setTimeout(() =>{
        callback("peanut butter");
    }, 1000);
}

module.exports = fetchData;

function fetchPromise(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("peanut butter");
        }, 1000);
    });
}

module.exports = fetchPromise;