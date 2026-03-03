const Pro=()=>{

    const p1=`import java.rmi.Remote;
import java.rmi.RemoteException;

public interface RemoteInterface extends Remote {
    String sayHello(String name) throws RemoteException;
}`

const p2=`
import java.rmi.RemoteException;
import java.rmi.server.UnicastRemoteObject;

public class RemoteImplementation extends UnicastRemoteObject implements RemoteInterface {
    protected RemoteImplementation() throws RemoteException {
        super();
    }

    @Override
    public String sayHello(String name) throws RemoteException {
        return "Hello, " + name + "! Welcome to the RMI world.";
    }
}`


const p3=`
import java.rmi.Naming;
import java.rmi.registry.LocateRegistry;

public class RMIServer {
    public static void main(String[] args) {
        try {
            LocateRegistry.createRegistry(1099);
            RemoteImplementation remoteObj = new RemoteImplementation();
            Naming.rebind("RemoteHello", remoteObj);
            System.out.println("RMI Server is Running...");
        } catch (Exception e) {
            System.out.println("Server exception: " + e.getMessage());
            e.printStackTrace();
        }
    }
}`


const p4 =`
import java.rmi.Naming; public class RMIClient {
public static void main(String[] args) 
{ try {
        RemoteInterface	remoteObj =(RemoteInterface) Naming.lookup("rmi://localhost/RemoteHello");
        String response = remoteObj.sayHello("Alice");
        System.out.println("Server Response: " + response);
        } catch (Exception e) {
        
            System.out.println("Client exception: " + e.getMessage());
             e.printStackTrace();
        }
}
}`

    return (
        <div style={{color:"white"}}>
            <p>{p1}</p>
            <p>{p2}</p>
            <p>{p3}</p>
            <p>{p4}</p>
            <p>{p4}</p>
            <p>{p4}</p>
            <p>{p4}</p>
        </div>
    )
}

export default Pro;