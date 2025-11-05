import { Dog } from "../interface/Dog";
import { Tiger } from "../interface/Tiger";

export class PetTiger implements Tiger {
    constructor(color: string) {
        console.log(`A pet tiger with ${color} color is created.`);
    }

    aboutMe(): void {
        console.log(`The ${this} says: Halum. I play in an animal circus.`);
    }

    inviteDog(dog: Dog): void {
        console.log(`The ${this} says: I saw a ${dog} in my town.`);
    }

    toString(): string {
        return "pet tiger";
    }
}
