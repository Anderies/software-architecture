// Created by: Anderies - Tue Nov 04 2025
import type { Dog } from "./interface/Dog";
import type { Tiger } from "./interface/Tiger";

export abstract class AnimalFactory {
    abstract createDog(color: String): Dog;
    abstract createTiger(color: String): Tiger;
}