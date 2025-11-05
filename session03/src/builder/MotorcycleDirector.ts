// Created by: Anderies - 05 Nov 2025

import { Director } from "./Director";
import { Builder } from "./interface/Builder";
import { Vehicle } from "./Vehicle";

export class MotorcycleDirector extends Director {
    constructor() {
        super();
    }
    public instruct(builder: Builder): Vehicle {
        builder.buildBody();
        builder.insertWheels();
        builder.addBrandName();
        return builder.getVehicle();
    }

}