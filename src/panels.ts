


import { ParkingLot } from "./parkingLot";
import { Vehicle } from "./vehicle";
import { Ticket } from "./ticket";
import { PaymentProcessor } from "./paymentProcessor";





export class EntryPanel {
    constructor(private parkingLot: ParkingLot) { }

    public processEntry(vehicle: Vehicle): Ticket | null {
        console.log(`\nEntry Panel: Vehicle ${vehicle.licencePlate} is entering.`);
        return this.parkingLot.parkVehicle(vehicle);
    }
}











export class ExitPanel {
    constructor(private parkingLot: ParkingLot, private paymentProcessor: PaymentProcessor) { }

    public processExit(ticket: Ticket): void {
        console.log(`\nExit Panel: Vehicle ${ticket.vehicle.licencePlate} is exiting.`);
        const fee = this.paymentProcessor.calculateFee(ticket);
        console.log(`Calculated fee: $${fee}`);

        if (this.paymentProcessor.processPayment(fee)) {
            this.parkingLot.checkOut(ticket);
        }
    }
}