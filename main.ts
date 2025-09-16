import { ParkingLot } from "./src/parkingLot";
import { PaymentProcessor } from "./src/paymentProcessor";
import { EntryPanel } from "./src/panels";
import { ExitPanel } from "./src/panels";
import { Vehicle } from "./src/vehicle";




const myParkingLot = new ParkingLot(3);
const myPaymentProcessor = new PaymentProcessor();
const myEntryPanel = new EntryPanel(myParkingLot);
const myExitPanel = new ExitPanel(myParkingLot, myPaymentProcessor);

myParkingLot.getStatus();
const car1 = new Vehicle('ABC-123');
const ticket1 = myEntryPanel.processEntry(car1);

myParkingLot.getStatus();

console.log('\n--- Simulating 2 hours later ---');
setTimeout(() => {
    if (ticket1) {
        myExitPanel.processExit(ticket1);
    }
    myParkingLot.getStatus();
}, 2000);
