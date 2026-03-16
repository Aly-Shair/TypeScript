// Arrays
let numbers: number[] = [1, 2, 3, 4, 5];
let fruits: Array<string> = ["Apple", "Banana", "Cherry"];
let mixed: (number | string)[] = [1, "Two", 3, "Four"];
// Array of objects
type Product = {
    id: number;
    name: string;
    price: number;
}
let products: Product[] = [
    {id: 1, name: "Laptop", price: 1000},
    {id: 2, name: "Phone", price: 500},
];
// Readonly array
let readonlyNumbers: ReadonlyArray<number> = [10, 20, 30];
// readonlyNumbers.push(40); // Error: Property 'push' does not exist on type 'readonly number[]'.
const moreNumbers: readonly number[] = [100, 200, 300];
// moreNumbers.pop(); // Error: Property 'pop' does not exist on type 'readonly number[]'.

// 2D Array
let matrix: number[][] = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
];

// Tuples
let user: [number, string, boolean] = [1, "Alice", true];
// Tuple with optional element
let address: [string, string, string?] = ["123 Main St", "Springfield"];
// Readonly tuple
let point: readonly [number, number] = [10, 20];
// point[0] = 15; // Error: Cannot assign to '0' because it is a read-only property.

// Named tuple elements
let rgb: [red: number, green: number, blue: number] = [255, 0, 0]; //named tuple is more preferable for better code readability

// An array of tuples
let coordinates: [number, number][] = [
    [10, 20],
    [30, 40],
    [50, 60],
];

// Enums
enum Direction {
    Up,
    Down,
    Left,
    Right
}
let move: Direction = Direction.Up;

// auto incremented values
enum Status {
    Pending = 100,    
    InProgress, // 101
    Completed   // 102
}
let taskStatus: Status = Status.InProgress;

// string enums
enum Color {
    Red = "RED",
    Green = "GREEN",
    Blue = "BLUE"
}
let favoriteColor: Color = Color.Green;

function getColorName(color: Color) {
    // 
}
getColorName(Color.Red);
// getColorName("RED"); // Error: Argument of type '"RED"' is not assignable to parameter of type 'Color'.

// Heterogeneous enums
enum Mixed { // not recommended
    No = 0,
    Yes = "YES"
}
let answer: Mixed = Mixed.Yes;

// Const enums
const enum Weekday {
    Monday,
    Tuesday,
    Wednesday,
    Thursday,
    Friday,
    Saturday,
    Sunday
}
let today: Weekday = Weekday.Wednesday;

// push to tuples
let tupleExample: [number, string] = [1, "One"];
// tupleExample.push(2); // allowed but not recommended
// console.log(tupleExample); // Output: [1, "One", 2]