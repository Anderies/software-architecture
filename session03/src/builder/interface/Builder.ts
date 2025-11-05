import { Vehicle } from "../Vehicle";

export interface Builder {
    buildBody(): void;
    insertWheels(): void;
    addBrandName(): void;      // book-style method name (no parameter)
    getVehicle(): Vehicle;
}