import { Vehicle } from "./vehicle";

export enum ParkingStatus {
    AVAILABLE = 'AVAILABLE',
    OCCUPIED = 'OCCUPIED',
    MAINTAINANCE = 'MAINTAINANCE'
}


export class ParkingSpot {
    private status: ParkingStatus = ParkingStatus.AVAILABLE;
    private parkedVehicle: Vehicle | null = null;

    constructor(public id: string) { }

    public isAvailable(): boolean {
        return this.status === ParkingStatus.AVAILABLE;
    }

    public parkVehicle(vehicle: Vehicle): void {
        if (this.isAvailable()) {
            this.parkedVehicle = vehicle;
            this.status = ParkingStatus.OCCUPIED;
            console.log(`Vehicle ${vehicle.licencePlate} parked at spot ${this.id}.`);
        } else {
            console.log(`Spot ${this.id} is already occupied.`);
        }
    }

    public unparkVehicle(): void {
        if (this.parkedVehicle) {
            console.log(`Vehicle ${this.parkedVehicle.licencePlate} has left spot ${this.id}.`);
            this.parkedVehicle = null;
            this.status = ParkingStatus.AVAILABLE;
        } else {
            console.log(`Spot ${this.id} is already available.`);
        }
    }
}