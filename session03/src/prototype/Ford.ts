// Created by: Anderies - 05 Nov 2025

import { BasicCar } from "./BasicCar";

export class Ford extends BasicCar {
    constructor() {
        super("Ford", 500000);
    }

    clone(): BasicCar {
        const cloneObj = Object.create(this);
        cloneObj.basePrice = this.basePrice;
        cloneObj.modelName = this.modelName;
        return cloneObj;
    }
}