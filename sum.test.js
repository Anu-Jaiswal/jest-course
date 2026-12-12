// const sum = require('./functions');

// test('adds 1 + 2 to equal 3', () => {
//     expect(sum(1, 2)).toBe(3);
// });

// test("two p[lus two is four", () => {
//     expect(2+2).toBe(4);
// })

// *toEqual* is used for comparing objects and arrays. It checks for deep equality, meaning it will check if the values of the properties are the same, rather than checking if they are the same reference in memory.
// test("object assignment", () => {
//     const data = { one: 1 };
//     data["two"] =2;
//     expect(data).toEqual({ one: 1 , two: 2});
// });

// *Falsy* values in JavaScript are values that evaluate to false when used in a boolean context. The falsy values in JavaScript are: false, 0, -0, 0n, "", null, undefined, and NaN. All other values are considered truthy.
// test("null is falsy", () => {
//     const n = null;
//     expect(n).toBeFalsy();
// });

// *Truthy* values in JavaScript are values that evaluate to true when used in a boolean context. All values that are not falsy are considered truthy. This includes objects, arrays, non-zero numbers, non-empty strings, and more.
// test("1 is truthy", () => {
//     const n =1;
//     expect(n).toBeTruthy();
// })

//*throw* is used to test if a function throws an error when called with certain arguments. It checks if the function throws an error of a specific type or with a specific message.
// const myfunction = require('./functions');

// test("throws an error for invalid input", () => {
//     expect(() => {
//         myfunction("string");
//     }).toThrow("Invalid input: not a number");
// });


//**ASYNCHRONOUS FUNCTIONS */
//done is a way for your test function to communicate with Jest: "Wait until I call you, then consider my test finished.

// const fetchData = require('./functions');

// test("the data is peanut butter", (done) => {
//     function callback(data){
//         try{
//             expect(data).toBe("peanut butter");
//             done();
//         } catch (error) {
//             done(error);
//         }
//     }
//     fetchData(callback);
// })

//**Promises *

const fetchPromise = require("./functions");

// test("the data is peanut butter", () => {
//     return expect(fetchPromise()).resolves.toBe("peanut butter");
// });

// test("the fetch fails with an error", () => {
//     return expect(fetchPromise()).rejects.toThrow("error");
// });

// test("the data is peanut butter", async()=> {
//     const data = await fetchPromise();
//     expect(data).toBe("peanut butter");
// });

// test("mock implementation of a basic function", () => {
//     const mock = jest.fn(x => 42+x);
//     expect(mock(1)).toBe(43);
//     expect(mock).toHaveBeenCalledWith(1);
// });

test("spying on a method of an object", () => {
    const video = {
        play() {
            return true;
        }
    };

    const spy = jest.spyOn(video, "play");
    video.play();

    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
})