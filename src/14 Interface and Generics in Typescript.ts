// Interface is more used
interface Chai{
    name: string;
    price: number;
    milk? : boolean; // optional property
}

const gingerChai: Chai = {
    name: "Ginger Chai",
    price: 25,
};

// readonly properties
interface Shop{
    readonly id: number;
    name: string;
}
        
const myShop: Shop = {
    id: 1,
    name: "The Tea Shop",
};
// myShop.id = 2; // Error: Cannot assign to 'id' because it is a read-only property.

// Function type interface
interface DiscountCalculator{
    (price: number): number;
}

const apply50: DiscountCalculator = (price: number): number => {
   return price*0.5; 
}

interface TeaMachine{
    start(): void;
    stop?(): void; // optional method
}

const myTeaMachine: TeaMachine = {
    start(){
        console.log("Tea Machine Started");
    }
    ,
    // stop(){
    //     console.log("Tea Machine Stopped");
    // }
}

// index signature
interface ChaiRatings{
    [flavour: string]: number; // index signature
}
const ratings: ChaiRatings = {
    "Masala": 5,
    "Ginger": 4.5,
    "Lemon": 4,
};


// interface Merging automtically
interface User{ // from library
    name: string;
}
interface User{ // from my code
    age: number;
}

const user: User = {
    name: "John",
    age: 30,
}

// Extending interfaces
interface A {a: string;}
interface B {b: string;}
interface C extends A, B { c: string;}

const exampleC: C = {
    a: "Hello",
    b: "World",
    c: "!"
}

// Generics 

function wrapInArray<T>(arg: T): T[]{
    return [arg];
}
wrapInArray<number>(5); // [5]
wrapInArray<string>("Hello"); // ["Hello"]
wrapInArray<boolean>(true); // [true]
wrapInArray({flavour: "ginger"});

function pair<A, B>(a: A, b: B): [A, B]{
    return [a, b];
}
pair<number, string>(1, "one"); // [1, "one"]

// Generic interface
interface Box<T>{
    content: T;
}

const box1: Box<string> = {
    content: "Tea Leaves"
};
const box2: Box<number> = {
    content: 100
};


interface ApiPromise<T>{
    status: number;
    data: T;
    error?: string;
}

const response1: ApiPromise<{flavour: string}> = {
    status: 200,
    data: {flavour: "Masala"},
};