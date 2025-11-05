import { AnimalFactory } from "./simplefactory/AnimalFactory";
// Created by: Anderies - Tue Nov 04 2025
function main() {
  console.log("Animal Factory Demo");

  const dog = AnimalFactory.createAnimal("dog");
  const tiger = AnimalFactory.createAnimal("tiger");

  dog.displayBehavior();
  tiger.displayBehavior();
}

main();
