// Created by: Anderies - 05 Nov 2025

import { BasicCar } from "./BasicCar";

export class Nano extends BasicCar {
    constructor() {
        super("Nano", 100000);
    }

    clone(): BasicCar {
        // Create a shallow copy of this instance
        const cloneObj = Object.create(this);
        cloneObj.basePrice = this.basePrice;
        cloneObj.modelName = this.modelName;
        return cloneObj;
    }

}