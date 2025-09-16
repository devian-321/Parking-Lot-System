import { ParkingSpot } from "./parking";
import { Vehicle } from "./vehicle";
import { Ticket } from "./ticket";


export class ParkingLot {
    private spots: ParkingSpot[];
    private ticketCounter = 0;

    constructor(private totalSpots: number) {
        this.spots = [];
        for (let i = 1; i <= totalSpots; i++) {
            this.spots.push(new ParkingSpot(`A${i}`));
        }
    }

    public getAvailableSpot(): ParkingSpot | undefined {
        return this.spots.find(spot => spot.isAvailable());
    }

    public parkVehicle(vehicle: Vehicle): Ticket | null {
        const availableSpot = this.getAvailableSpot();

        if (availableSpot) {
            availableSpot.parkVehicle(vehicle);
            const ticketId = `TICKET-${++this.ticketCounter}`;
            return new Ticket(ticketId, vehicle, new Date(), availableSpot);
        } else {
            console.log(`Parking lot is full. Vehicle ${vehicle.licencePlate} cannot park.`);
            return null;
        }
    }

    public checkOut(ticket: Ticket): void {
        ticket.parkingSpot.unparkVehicle();
        console.log(`Vehicle ${ticket.vehicle.licencePlate} has checked out.`);
    }

    public getStatus(): void {
        const occupiedSpots = this.spots.filter(spot => !spot.isAvailable()).length;
        const totalSpots = this.spots.length;
        console.log(`\nParking Lot Status: ${occupiedSpots} of ${totalSpots} spots occupied.`);
    }
}