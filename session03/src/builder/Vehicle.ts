export abstract class Vehicle {
    protected parts: string[] = [];

    addPart(part: string): void {
        this.parts.push(part);
    }

    showProduct(): void {
        console.log("\nThese are the construction sequences:");
        this.parts.forEach(p => console.log(" " + p));
    }
}