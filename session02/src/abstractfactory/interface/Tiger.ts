import { Dog } from "./Dog";

export interface Tiger{
    aboutMe(): void;
    inviteDog(dog: Dog): void;
}