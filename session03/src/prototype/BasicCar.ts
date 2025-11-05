// Created by: Anderies - 05 Nov 2025

export abstract class BasicCar {
    modelName: string;
    basePrice: number;

    constructor(modelName: string, basePrice: number) {
        this.modelName = modelName;
        this.basePrice = basePrice;
    }

    // The clone method simulates object duplication
    abstract clone(): BasicCar;

    showDetails(): void {
        console.log(`${this.modelName} 
            costs $${this.basePrice}`);
    }
}