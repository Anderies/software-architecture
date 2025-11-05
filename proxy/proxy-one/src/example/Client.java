package example;

public class Client {
    public static void main(String[] args) {
        System.out.println("*** Proxy Pattern Example ***");

        Subject proxy = new ProxySubject();
        proxy.doSomeWork();
    }
}
