class DBConnection{
    // single private instance holder
    private static instance: DBConnection;

    // Private constructor to prevent direct instantiation
    private constructor() {
        console.log("DBConnection instance created.");
    }

    /** classic singleton accessor */
    public static getInstance(): DBConnection {
        if (!DBConnection.instance) {
            DBConnection.instance = new DBConnection();
        }
        return DBConnection.instance;
    }
}