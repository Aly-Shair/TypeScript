// type narrowing
function makeChai(type: string | number) {
    if (typeof type === "string") {
        return (`Making a cup of ${type} chai.`);
    } else {
        return (`Making a special chai with code number ${type}.`);
    }
}

function makeChai_2(type: string | number) {
        return (`Making a cup of ${type} chai.`);
}

// we can see the diff that in makeChai function when we use dot after type it will give us functions based of weather it is string or number but in makeChai_2 it will give us other functions and less 


function serveChai(msg? : string) {
    if (msg) {
        return (`Serving chai: ${msg}`);
    } else {
        return ("Serving chai: Enjoy your chai!");
    }
}

function orderChai(size: "small" | "medium" | "large" | number) {
 
    if ( size === "small") {
        return "You ordered a small chai.";
    } else if ( size === "medium") {
        return "You ordered a medium chai.";
    } else if ( size === "large") {   
        return "You ordered a large chai.";
    }
    else {
        return `You ordered a special chai with code number ${size}.`;
    }
}


class kuladChai{
    serve(){

        return "Serving kulad chai in a traditional clay cup.";
    }
}

class Cutting{
    serve(){
        return "Serving cutting chai in a glass.";
    }
}

function serve(chai: kuladChai | Cutting) {
    if (chai instanceof kuladChai) {
        return chai.serve();
    }
}

type ChaiOrder = {
    teaType: string;
    size: "small" | "medium" | "large";
    sugarLevel: number;
}

function isChaiOrder(obj: any): obj is ChaiOrder {
    return (
        typeof obj === "object" &&
        obj !== null &&
        typeof obj.teaType === "string" &&
        (obj.size === "small" || obj.size === "medium" || obj.size === "large") &&
        typeof obj.sugarLevel === "number"
    )
}

function processOrder(order: ChaiOrder | string) {
    if (isChaiOrder(order)) {
        return `Processing order: ${order.size} ${order.teaType} chai with sugar level ${order.sugarLevel}.`;
    }
    return `serving default chai for ${order}.`;
}

type MasalaChai = {type: "masala", spiceLevel: number};
type AdrakChai = {type: "adrak", gingerAmount: number};
type TulsiChai = {type: "tulsi", herbStrength: number};

type Chai = MasalaChai | AdrakChai | TulsiChai;

function prepareChai(chai: Chai) {
    switch(chai.type){
        case "masala":
            return `Preparing masala chai with spice level ${chai.spiceLevel}.`;
            break;
        case "adrak":
            return `Preparing adrak chai with ginger amount ${chai.gingerAmount}.`;
            break;
        case "tulsi":
            return `Preparing tulsi chai with herb strength ${chai.herbStrength}.`;
            break;
    }
}

function brew(order: MasalaChai | AdrakChai){
    if("spiceLevel" in order){
        return `Brewing masala chai with spice level ${order.spiceLevel}.`;
    } else {
        return `Brewing adrak chai with ginger amount ${order.gingerAmount}.`;
    }
}

function isStringArray(arr: unknown): arr is string[] {
    return Array.isArray(arr) && arr.every(item => typeof item === "string");
}