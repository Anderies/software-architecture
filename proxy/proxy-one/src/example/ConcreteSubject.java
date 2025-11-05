package example;
class ConcreteSubject extends Subject {
    @Override
    public void doSomeWork() {
        System.out.println("ConcreteSubject: Doing some work.");
    }
}