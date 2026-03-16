const obj = {
    name: "Coffee",
    price: 30,
    isHot: true,
}

// declaring obj types
let tea: {
    name: string;
    price: number;
    isHot: boolean;
}

tea = {
    name: "Tea",
    price: 25,
    isHot: false,
}

// Alias object

type Tea ={
    name: string;
    price: number;
    ingredients: string[];
}

const adrakChai: Tea = {
    name: "Adrak Chai",
    price: 35,
    ingredients: ["tea", "ginger", "milk", "sugar"],
}

// duck typing

// 1
type Cup = {
    size: string;
}

let smallCup: Cup = {
    size: "small",
    // material: "plastic", /error: Object literal may only specify known properties, and 'material' does not exist in type 'Cup'.
}

let bigCup = {size: "big", material: "ceramic"}
smallCup = bigCup; // valid due to duck typing

// 2
type brew = {brewTime: number}
const coffee = {brewTime: 5, name: "Latte"}
let myBrew: brew = coffee; // valid due to duck typing

type Item = {name: string; quantity: number;}
type Address = {street: string; pin: string;}

type Order = {
    id: string;
    item: Item[];
    shippingAddress: Address;
}


// type Chai = {
//     name: string;
//     price: number;
//     isHot: boolean;
// }

// const updateChai = (updates: Partial<Chai>) => {
//     console.log(updates);
// }

// updateChai({price: 40}); // dont need to pass all properties of Chai due to Partial utility type
// updateChai({}) // you can also pass empty object // it can cause issue 

type ChaiOrder = {
    name?: string;
    quantity?: number;
};
const placeOrder = (order: Required<ChaiOrder>) => {
    console.log(order);
}

placeOrder({name: "Ginger Chai", quantity: 2}); // all properties are required due to Required utility type // even in the type declaration they are optional


type Chai = {
    name: string;
    price: number;
    isHot: boolean;
    ingredients: string[];
}

type BasicChaiInfo = Pick<Chai, 'name' | 'price'>; // only pick name and price properties

const chaiInfo : BasicChaiInfo = {
    name: "Masala Chai",
    price: 40,
    // isHot: true, // error: Object literal may only specify known properties, and 'isHot' does not exist in type 'BasicChaiInfo'.
}

type ChaiWithoutIngredients = Omit<Chai, 'ingredients'>; // omit ingredients property

const chaiDetails: ChaiWithoutIngredients = {   
    name: "Elaichi Chai",
    price: 45,
    isHot: true,
    // ingredients: ["tea", "elaichi", "milk"], // error: Object literal may only specify known properties, and 'ingredients' does not exist in type 'ChaiWithoutIngredients'.
}