// union
let score: number | string; // score ab number ya string dono ho sakta ha
score = 33;
score = "A+";
console.log(`Score is: ${score}`);

// any
let data: any; // data kisi bhi type ka ho sakta ha
data = 45;
data = "45";
console.log(`Data is: ${data}`);

let apiRequest: "pending" | "success" | "error"; // apiRequest sirf in teeno values me se koi ho sakta ha
apiRequest = "pending";
console.log(`API Request status: ${apiRequest}`);


const orders = ["12", '20', '28', '42'];

let currentOrder : string | undefined; // currentOrder ab string ya undefined ho sakta ha

for (let order of orders) {
    if(order === '28') {
        currentOrder = order; // currentOrder ki type ab string ho gayi ha kyun ke order string ha
        break;
    }
}



console.log(`Current Order: ${currentOrder}`);