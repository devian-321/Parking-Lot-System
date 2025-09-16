import { Vehicle } from "./vehicle";
import { ParkingSpot } from "./parking";

export class Ticket {
    constructor(
        public id: string,
        public vehicle: Vehicle,
        public entryTime: Date,
        public parkingSpot: ParkingSpot
    ) { }
}