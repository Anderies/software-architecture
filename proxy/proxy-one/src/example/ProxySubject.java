package example;

public class ProxySubject extends Subject {
    private Subject subject;

    public ProxySubject() {
        // We create only one instance
        // of the ConcreteSubject
        if (subject == null) {
            subject = new ConcreteSubject();
        }
    }

    @Override
    public void doSomeWork() {
        System.out.println("Proxy call is happening now.");
        subject.doSomeWork();
    }

}
