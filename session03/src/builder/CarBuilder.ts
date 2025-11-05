import { Car } from "./Car";
import { Builder } from "./interface/Builder";
import { Vehicle } from "./Vehicle";

export class CarBuilder implements Builder {
    private car: Car;
    private brandName: string;

    constructor(brandName: string) {
        this.brandName = brandName;
        this.car = new Car(brandName);
    }

    buildBody(): void {
        this.car.addPart("Car body has been built.");
    }

    insertWheels(): void {
        this.car.addPart("4 wheels are added to the car.");
    }

    addBrandName(): void {
        this.car.addPart(`Car brand has been set to: 
            ${this.brandName}`);
    }

    getVehicle(): Vehicle {
        return this.car;
    }
}