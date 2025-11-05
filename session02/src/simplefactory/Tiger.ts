import { Animal } from "./Animal";

class Tiger implements Animal {
    displayBehavior(): void {
        console.log("Tiger: i roar");
    }
}

export { Tiger };