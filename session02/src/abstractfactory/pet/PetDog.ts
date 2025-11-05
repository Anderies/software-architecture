import { Dog } from "../interface/Dog";

export class PetDog implements Dog {
  constructor(color: string) {
    console.log(`A pet dog with ${color} color is created.`);
  }

  displayMe(): void {
    console.log(`The ${this} says: Bow-Wow. I prefer to stay at home.`);
  }

  toString(): string {
    return "pet dog";
  }
}
