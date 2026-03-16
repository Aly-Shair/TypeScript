// excepting parameters and returning types in TypeScript functions
function greet(name: string, greeting: string = "Hello"): string {
    return `${greeting}, ${name}!`;
}

console.log(greet("Alice")); // Output: Hello, Alice!

// Function with optional parameter
function introduce(name: string, age?: number): string {
    if (age) {
        return `My name is ${name} and I am ${age} years old.`;
    }
    return `My name is ${name}.`;
}

// not returning anything
function logMessage(message: string): void {
    console.log(`Log: ${message}`);
}

// function with rest parameters
function sum(...numbers: number[]): number {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}

// object as parameter
type User = {
    id: number;
    username: string;
    isAdmin?: boolean; // optional property
}
function createUser(user: User): string {
    return `User ${user.username} created with ID ${user.id}. Admin: ${user.isAdmin ? 'Yes' : 'No'}`;
}