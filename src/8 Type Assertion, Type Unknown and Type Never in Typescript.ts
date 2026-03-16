// type assertion
// 1
let response: any = "42"
let responseLength: number = (response as string).length // (response as string) is type assertion
// 2
type Book = {
    name: string;
}
let bookString = "{'name': 'TypeScript'}" // let say ye data tha local storaeg me
let bookObject = JSON.parse(bookString) as Book // type assertion // lekin jab local storage se data milega to wo string me hoga to hume type assertion karna padega
console.log(bookObject.name) // insertion ki wajah se jab me bookObject. likhu ga to mujhey name ka suggestion milega warna nahi milega

// 3
const inputElement = document.getElementById("username") as HTMLInputElement // type assertion

// any vs unknown type

let value: any;

value = true;
value = 42;
value = "Hello World";
value.toUpperCase() // koi error nahi dega kyunki value ka type any hai

let value2: unknown;

value2 = true;
value2 = 4.5;
value2 = 42;
value2 = "Hello World";
// value2.toUpperCase() // error dega kyunki value2 ka type unknown hai aur unknown type pe hum koi bhi operation nahi kar sakte
if (typeof value2 === "string") {
    console.log(value2.toUpperCase()) // ab error nahi dega kyunki humne type check kar liya hai
}

// try catch 

try {}
catch(error){
    if(error instanceof Error){
        console.log(error.message)
    }else{
        console.log("Unknown error", error)
    }
}

const data: unknown = "Hello TypeScript"
const strData: string = data as string // type assertion from unknown to string

// never type
// type Role = "admin" | "user"
// function redirectBasedOnRole(role: Role): void{
//     if(role === "admin"){
//         console.log("Redirect to admin dashboard")
//         return;
//     }
//     else if(role === "user"){
//         console.log("Redirect to user dashboard")
//         return;
//     }
//     role; // role ab kabhi bhi yahan nahi aa sakta
//     // iska type ab never ho jayega
//     // hum yahan pe exhaustive check kar sakte hain

// }

type Role = "admin" | "user" | "guest"
function redirectBasedOnRole(role: Role): void{
    if(role === "admin"){
        console.log("Redirect to admin dashboard")
        return;
    }
    else if(role === "user"){
        console.log("Redirect to user dashboard")
        return;
    }
    role; // ab role ho jai ga "guest"
}

function neverReturn(): never{
    throw new Error("This function never returns")
    // return; // ye bhi error dega kyunki function ka return type never hai to ye kabhi return nahi kar sakta
}