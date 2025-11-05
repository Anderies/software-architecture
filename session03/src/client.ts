import { AnimalFactory } from "./abstractfactory/AnimalFactory";
import { WildAnimalFactory } from "./abstractfactory/WildAnimalFactory";
import { PetAnimalFactory } from "./abstractfactory/PetAnimalFactory";
import { FactoryProvider } from "./abstractfactory/FactoryProvider";
import { Nano } from "./prototype/Nano";
import { Ford } from "./prototype/Ford";
import { CarDirector } from "./builder/CarDirector";
import { MotorCycleBuilder } from "./builder/MotorCycleBuilder";
import { MotorcycleDirector } from "./builder/MotorcycleDirector";
import { CarBuilder } from "./builder/CarBuilder";
import { Vehicle } from "./builder/Vehicle";

/* Variation 1: direct factories */
main();

/* main */
function main(): void {
  // demoVariation1();
  // demoVariation2();
  // demoVariation3();
  // const client3 = new Client3(new WildAnimalFactory());
  // client3.demoVariation3();

  // demoPrototype();
  demoBuilder();
}

function demoBuilder(): void {
  console.log("*** Builder Pattern ***");

  // Build a Car
  const carBuilder = new CarBuilder("Ford");
  const carDirector = new CarDirector();
  const car: Vehicle = carDirector.instruct(carBuilder);
  car.showProduct();

  // Build a Motorcycle
  const bikeBuilder = new MotorCycleBuilder("Honda");
  const bikeDirector = new MotorcycleDirector();
  const bike: Vehicle = bikeDirector.instruct(bikeBuilder);
  bike.showProduct();
}

function demoVariation1(): void {
  console.log("***Abstract Factory Pattern Demo. Variation-1***\n");

  let animalFactory: AnimalFactory;

  // Wild
  animalFactory = new WildAnimalFactory();
  const wildDog = animalFactory.createDog("white");
  const wildTiger = animalFactory.createTiger("golden and cinnamon");
  // Pet
  animalFactory = new PetAnimalFactory();
  const petDog = animalFactory.createDog("black");
  const petTiger = animalFactory.createTiger("yellow");


  wildDog.displayMe();
  wildTiger.aboutMe();
  wildTiger.inviteDog(wildDog);

  console.log("\n************\n");


  petDog.displayMe();
  petTiger.aboutMe();
  petTiger.inviteDog(petDog);
}


function demoPrototype(): void {
  const nanoPrototype = new Nano();
  const fordPrototype = new Ford();

  // Clone Nano and Ford with small modifications
  const clonedNano = nanoPrototype.clone();
  clonedNano.basePrice = nanoPrototype.basePrice + 50000;

  const clonedFord = fordPrototype.clone();
  clonedFord.basePrice = fordPrototype.basePrice + 80000;

  console.log("---- Prototype Pattern Demo ----");
  clonedNano.showDetails();  // Output: Nano costs $150000
  clonedFord.showDetails();  // Output: Ford costs $580000
}

/* Variation 2: FactoryProvider */
function demoVariation2(): void {
  console.log("\n***Abstract Factory Pattern Demo. Variation-2 (FactoryProvider)***\n");

  let animalFactory = FactoryProvider.getFactory("wild");
  const dog1 = animalFactory.createDog("white");
  const tiger1 = animalFactory.createTiger("golden and cinnamon");

  dog1.displayMe();
  tiger1.aboutMe();
  tiger1.inviteDog(dog1);

  console.log("\n************\n");

  animalFactory = FactoryProvider.getFactory("pet");
  const dog2 = animalFactory.createDog("black");
  const tiger2 = animalFactory.createTiger("yellow");

  dog2.displayMe();
  tiger2.aboutMe();
  tiger2.inviteDog(dog2);
}

/* Variation 3: composition (client holds factory) */
class Client3 {
  private factory: AnimalFactory;
  constructor(factory: AnimalFactory) {
    this.factory = factory;
  }
  getFactory(): AnimalFactory {
    return this.factory;
  }

  public demoVariation3(): void {
    console.log("\n***Abstract Factory Pattern Demo. Variation-3 (Composition)***\n");

    let client = new Client3(new WildAnimalFactory());
    let factory = client.getFactory();
    const dog = factory.createDog("white");
    const tiger = factory.createTiger("golden and cinnamon");
    dog.displayMe();
    tiger.aboutMe();
    tiger.inviteDog(dog);

    client = new Client3(new PetAnimalFactory());
    factory = client.getFactory();
    const pDog = factory.createDog("black");
    const pTiger = factory.createTiger("yellow");
    pDog.displayMe();
    pTiger.aboutMe();
    pTiger.inviteDog(pDog);
  }
}



