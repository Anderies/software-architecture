import type { Dog } from "../interface/Dog";
import type { Tiger } from "../interface/Tiger";

export class WildTiger implements Tiger {
  constructor(color: string) {
    console.log(`A wild tiger with ${color} color is created.`);
  }

  aboutMe(): void {
    console.log(`The ${this} says: I prefer hunting in jungles.Halum.`);
  }

  inviteDog(dog: Dog): void {
    console.log("Wild Tiger: Inviting a wild dog to team up for the hunt.");
  }
  toString(): string {
    return "wild tiger";
  }
}