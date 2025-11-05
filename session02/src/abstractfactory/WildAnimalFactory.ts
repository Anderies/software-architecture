// Concrete Factory 1 : Wild Animal Factory
import { AnimalFactory } from "./AnimalFactory";
import { Dog } from "./interface/Dog";
import { Tiger } from "./interface/Tiger";
import { WildDog } from "./wild/WildDog";
import { WildTiger } from "./wild/WildTiger";

export class WildAnimalFactory extends AnimalFactory {
    constructor() {
        super();
        console.log("You opt for a wild animal factory.\n");
    }

    public createDog(color: string): Dog {
        return new WildDog(color);
    }

    public createTiger(color: string): Tiger {
        return new WildTiger(color);
    }


}