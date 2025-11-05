import { Dog } from "../interface/Dog";

export class WildDog implements Dog {
    constructor(private color: string) {
        console.log(`A wild dog with ${color} color is created.`);
    }

    public displayMe(): void {
        console.log(`The ${this} says: I prefer to roam freely in jungles. Bow-Wow.`);
    }

    public toString(): String {
        return "Wild Dog";
    }
}