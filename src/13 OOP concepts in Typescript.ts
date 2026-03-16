class Chai{
    name: string;
    price: number;

    // constructor(flavor: string, price: number){
    //     this.name = flavor;
    //     this.price = price;
    // }
    constructor(flavor: string){
        this.name = flavor;
        console.log(this); // shows the object being created
        
    }
}
const masalaChai = new Chai( "Masala Chai", 30);

// masalaChai.name = "Masala Chai";
// masalaChai.price = 30;

// Access Modifiers
class Tea{
    public name: string = "Masala" ; // default is public
    private secretIngredient: string = "Cardamom" ;
    protected temperature: number = 25 ;


    revealSecret(){
        return this.secretIngredient;
    }

}

class Shop{
    protected shopName: string = "The Tea Shop";
}

class Branch extends Shop{
    getShopName(){
        return this.shopName;
    }
}
new Branch().getShopName(); // valid
// new Shop().shopName; // error: Property 'shopName' is protected and only accessible within class 'Shop' and its subclasses.


class Walet{
    #balance: number = 1000; // private field used in js

    getBalance(){
        return this.#balance;
    }
}

const myWalet = new Walet();
// console.log(myWalet.#balance); // Error: Private field '#balance' must be declared in an enclosing class
console.log(myWalet.getBalance()); // valid

// Readonly modifier
class Coffee{
    readonly brand: string;
    constructor(brand: string){
        this.brand = brand;
    }
}

class ModernChai{
    private _sugar = 2; // private property
    get sugar(){
        return this._sugar;
    }
    set sugar(value: number){
        if(value < 0){
            console.log("Sugar level cannot be negative");
            return;
        }
        this._sugar = value;
    }
}

const myChai = new ModernChai();
console.log(myChai.sugar);


class EkChai{
    static shopName: string = "Ek Chai Cafe";
    constructor(public flavor: string){}
}

console.log(EkChai.shopName); // Accessing static property without creating an instance


abstract class Drink{
    abstract prepare(): void;
}

class Lemonade extends Drink{
    prepare(){
        console.log("Preparing Lemonade");
    }
}

// Composition over Inheritance

class Heater{
    heat(){

    }
}

class ChaiMaker{
    constructor(private heater: Heater){}
    makeChai(){
        this.heater.heat();
        console.log("Chai is ready!");
    }
}