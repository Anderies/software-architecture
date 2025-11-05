import { AnimalFactory } from "./abstractfactory/AnimalFactory";
import { WildAnimalFactory } from "./abstractfactory/WildAnimalFactory";
import { PetAnimalFactory } from "./abstractfactory/PetAnimalFactory";
import { FactoryProvider } from "./abstractfactory/FactoryProvider";

/* Variation 1: direct factories */
function demoVariation1(): void {
  console.log("***Abstract Factory Pattern Demo. Variation-1***\n");

  let animalFactory: AnimalFactory;

  // Wild
  animalFactory = new WildAnimalFactory();
  const wildDog = animalFactory.createDog("white");
  const wildTiger = animalFactory.createTiger("golden and cinnamon");

  wildDog.displayMe();
  wildTiger.aboutMe();
  wildTiger.inviteDog(wildDog);

  console.log("\n************\n");

  // Pet
  animalFactory = new PetAnimalFactory();
  const petDog = animalFactory.createDog("black");
  const petTiger = animalFactory.createTiger("yellow");

  petDog.displayMe();
  petTiger.aboutMe();
  petTiger.inviteDog(petDog);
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
}

function demoVariation3(): void {
  console.log("\n***Abstract Factory Pattern Demo. Variation-3 (Composition)***\n");

  let client = new Client3(new WildAnimalFactory());
  let factory = client.getFactory();
  const dog = factory.createDog("white");
  const tiger = factory.createTiger("golden and cinnamon");
  dog.displayMe();
  tiger.aboutMe();
  tiger.inviteDog(dog);

  console.log("\n************\n");

  client = new Client3(new PetAnimalFactory());
  factory = client.getFactory();
  const pDog = factory.createDog("black");
  const pTiger = factory.createTiger("yellow");
  pDog.displayMe();
  pTiger.aboutMe();
  pTiger.inviteDog(pDog);
}

/* main */
function main(): void {
  demoVariation1();
  // demoVariation2();
  // demoVariation3();
}

main();
