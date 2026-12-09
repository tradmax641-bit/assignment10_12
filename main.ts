
import { readFileSync } from "node:fs";
import * as path from "node:path";
import { bubbleSort } from "./src/bubble_merge";

const filePath = path.join(
    __dirname,
    "src",
    "unsorted_decimal_array.json"
);

const data = readFileSync(filePath, "utf8");
const numbers: number[] = JSON.parse(data);

console.log("Imported array:", bubbleSort(numbers));

console.log("1. Unsorted:", bubbleSort([5, 2, 8, 1, 4]));
console.log("2. Already sorted:", bubbleSort([1, 2, 3, 4]));
console.log("3. Descending:", bubbleSort([1, 5, 3, 2], false));
console.log("4. Duplicates:", bubbleSort([4, 2, 4, 1, 2]));
console.log("5. Negative and decimals:", bubbleSort([-2.5, 0, 3.7, -1.2]));
console.log("6. One element:", bubbleSort([7]));
console.log("7. Empty array:", bubbleSort([]));
