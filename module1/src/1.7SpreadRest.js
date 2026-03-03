// Spread Operator
// Rest Operator
// and Destructuring Assignment
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
//! Spread Operator (...)
// TypeScript/JavaScript-এ Spread মানে হচ্ছে একটা array বা object-এর সব value বা property আলাদা আলাদা করে “ফেলানো”। সহজভাবে বললে, এটা একটা collection-এর সব element বা property কে আলাদা করে অন্য জায়গায় বসানোর পদ্ধতি।
//todo BASIC EXAMPLE
// 1️⃣ Array-এ Spread
var arr1 = [1, 2, 3];
var arr2 = __spreadArray(__spreadArray([], arr1, true), [4, 5], false); // arr1 এর সব value আলাদা করে বসানো হয়েছে
console.log(arr2); // Output: [1, 2, 3, 4, 5]
// এখানে ...arr1 মানে হলো 1, 2, 3 আলাদা করে arr2-তে বসানো। এটা copy করার সময় বা combine করার সময় খুব useful।
var arr3 = [1, 2, 3];
var arr4 = [4, 5];
// arr4.push(arr3);
console.log(arr4); //[4, 5, [1, 2, 3]]
// push method পুরো array-কে single element হিসেবে arr2-এর শেষে বসায়। তাই arr2 তে [1, 2, 3] পুরোটা একটা nested array হিসেবে চলে আসে।
// Spread ব্যবহার করলে আলাদা elements হিসেবে বসানো যায়:
var arr5 = [1, 2, 3];
var arr6 = [4, 5];
arr6.push.apply(arr6, arr5); // Spread operator ব্যবহার
console.log(arr6); //[4, 5, 1, 2, 3]
// এখানে ...arr1 মানে [1, 2, 3] কে আলাদা করে 3টা element হিসেবে arr2 তে push করা।
// 2️⃣ Object-এ Spread
var obj1 = { a: 1, b: 2 };
var obj2 = __assign(__assign({}, obj1), { c: 3 }); // obj1 এর সব property আলাদা করে বসানো
console.log(obj2); // Output: { a: 1, b: 2, c: 3 }
// ...obj1 মানে হলো a:1, b:2 আলাদা করে নতুন object-এ বসানো। আগের value overwrite করতে চাইলে নতুন value বসাতে পারো:
