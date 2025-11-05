import { Builder } from "./interface/Builder";
import { Motorcycle } from "./Motorcycle";
import { Vehicle } from "./Vehicle";

export class MotorCycleBuilder implements Builder {
    private bike: Motorcycle;
    private brandName: string;

    constructor(brandName: string) {
        this.brandName = brandName;
        this.bike = new Motorcycle(brandName);
    }

    buildBody(): void {
        this.bike.addPart("Motorcycle body has been built.");
    }

    insertWheels(): void {
        this.bike.addPart("2 wheels are added to the motorcycle.");
    }

    addBrandName(): void {
        this.bike.addPart(`Motorcycle brand has been set to: 
            ${this.brandName}`);
    }

    getVehicle(): Vehicle {
        return this.bike;
    }

}