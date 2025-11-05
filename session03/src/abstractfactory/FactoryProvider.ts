/**
 * Optional helper to get the desired factory by a string key.
 * Matches the book's FactoryProvider.getFactory("wild" | "pet")
 */

// Created by: Anderies - Wed Nov 05 2025
import { AnimalFactory } from "./AnimalFactory";
import { WildAnimalFactory } from "./WildAnimalFactory";
import { PetAnimalFactory } from "./PetAnimalFactory";

export class FactoryProvider {
  static getFactory(factoryType: string): AnimalFactory {
    const key = factoryType.toLowerCase();
    if (key.includes("wild")) {
      return new WildAnimalFactory();
    } else if (key.includes("pet")) {
      return new PetAnimalFactory();
    } else {
      throw new Error("You need to pass either wild" +
        "or pet as argument.");
    }
  }
}
