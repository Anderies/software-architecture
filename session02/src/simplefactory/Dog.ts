import { Animal } from "./Animal";

class Dog implements Animal {
    displayBehavior(): void {
        console.log("Dog: i barks");
    }
}

export { Dog };