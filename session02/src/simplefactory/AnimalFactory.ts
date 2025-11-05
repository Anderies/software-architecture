// Created by: Anderies - Tue Nov 04 2025
import type { Animal } from "./Animal";
import { Dog } from "./Dog";
import { Tiger } from "./Tiger";

export class AnimalFactory {
    static createAnimal(type: string): Animal {
        if (type === "dog") {
            return new Dog();
        } else if (type === "tiger") {
            return new Tiger();
        } else {
            throw new Error("Unknown animal type");
        }
    }
}