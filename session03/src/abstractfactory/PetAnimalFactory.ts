import { AnimalFactory } from "./AnimalFactory";
import { Dog } from "./interface/Dog";
import { Tiger } from "./interface/Tiger";
import { PetDog } from "./pet/PetDog";
import { PetTiger } from "./pet/PetTiger";

export class PetAnimalFactory extends AnimalFactory {
  constructor() {
    super();
    console.log("You opt for a pet animal factory.\n");
  }

  createDog(color: string): Dog {
    return new PetDog(color);
  }

  createTiger(color: string): Tiger {
    return new PetTiger(color);
  }
}
