// Created by: Anderies - 05 Nov 2025

import { Vehicle } from "./Vehicle";

export class Motorcycle extends Vehicle {
    private brandName: string;

    constructor(brandName: string) {
        super();
        this.brandName = brandName;
        console.log(`\nWe are about to make a ${brandName} motorcycle.`);
    }
}