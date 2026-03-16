type ChaiOrder = {
    type: string;
    sugar: number;
    strong: boolean;
};

function makeChai(order: {type: string; sugar: number; strong: boolean}) {
    console.log(order);
}
function serveChai(order: {type: string; sugar: number; strong: boolean}) {
    console.log(order);
}

function processChai(order: ChaiOrder) {
    makeChai(order);
    serveChai(order);
}

type TeaRecipe = {
    water: number;
    milk: number;
}

// interface TeaRecipe {
//     water: number;
//     milk: number;
// }

class MasalaChai implements TeaRecipe{
    water = 200;
    milk = 100;
}

// type CupSize = 'small' | 'medium' | 'large'; // can't be implemented in class
interface CupSize { // interface is more best to implement in class
    size: 'small' | 'medium' | 'large';
}

class TeaCup implements CupSize{
    size: "small" | "medium" | "large" = 'medium';
}

// type Response = {ok: false} | {ok: true}
interface Response {ok: boolean}
class myRes implements Response {
    ok: boolean = true;
}
// 
type TeaType = "black" | "green" | "herbal"; // these are also called literal types // Q K literally ik value di ha 
function prepareTea(type: TeaType) {
    console.log(`Preparing ${type} tea`);
}
// 

type BaseChai = {teaLeaves: number;};
type Extra = {masala: number;};
type MasalaChaiOrder = BaseChai & Extra; // & means both necessary // intersection type

const cup: MasalaChaiOrder = {
    teaLeaves: 5,
    masala: 10
}

// optional values

type User = {
    username: string;
    email?: string; // optional
}

const u1: User = {
    username: "john_doe"
}

// Read only properties
type Config = {
    readonly appName: string;
    version: number;
}
const config: Config = {
    appName: "MyApp",
    version: 1.0
};
// config.appName = "NewApp"; // Error: Cannot assign to 'appName' because it is a read-only property.