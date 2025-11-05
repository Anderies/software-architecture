// Created by: Anderies - Tue Nov 04 2025
class President {
    // single private instance holder
    private static object: President;

    // Private constructor to prevent direct instantiation
    private constructor() {
        console.log("Captain instance created.");
    }

    /** classic singleton accessor */
    public static getPresident(): President {
        if (!President.object) {
            President.object = new President();
        }
        return President.object;
    }
}
export default President;