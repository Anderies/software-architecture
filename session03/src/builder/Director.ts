// Created by: Anderies - 05 Nov 2025

import { Builder } from "./interface/Builder";
import { Vehicle } from "./Vehicle";

export abstract class Director {
    public abstract instruct(builder: Builder): Vehicle;
}