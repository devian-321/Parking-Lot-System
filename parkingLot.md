## Major entities

- VehicleSize (Small, Medium, Large)
  - A `Vehicle` **HAS-A** a `VehicleSize`. This is not an inheritance relationship.
- Vehicle
  - The `IS-A` relationship is used for specific vehicle types like `Car` or `Bus`, which are both a type of `Vehicle`.

- ParkingSpot
  - **HAS-A** (weak) relationship with vehicle ==> Aggregation
  - **HAS-A** (strong) relationship with parkingSpotType(small, medium, large).
- ParkingFloor 
  - **HAS-A** (Strong) ParkingSpot (One - Many)
  - **HAS-A** (Strong) DisplayPanel
- EntryPanel
  - **Uses** a Vehicle (Association)
  - **Uses** a `ParkingLot` to find a spot.
  - **Uses** Ticket
  - **HAS-A** (Strong) DisplayPanel
- ExitPanel
  - **Uses** a `Ticket`.
  - **Uses** a `ParkingLot` to finalize checkout.
- Payments
  - **Uses** a Ticket
- Ticket
  - **Uses** a Vehicle
- ParkingLot
  - **Has-A** (strong) ParkingFloor
  - **Has-A** (strong) EntryPanel
  - **Has-A** (strong) ExitPanel
  - **Uses** a Vehicle

- DisplayBoard
  - **Uses** a `ParkingFloor`

---

## DetailDesign

### Vehicle
+ RegistrationNumber
+ VehicleSize
---------
+ getRN()
+ getSize()

### ParkingSpot
- id
- status (EMPTY / OCCUPIED / SERVICED)
- type (SMALL / MEDIUM / LARGE / EXTRA_LARGE)
- vehicle (Defaults to null)
-----------------
+ getStatus()
+ parkVehicle(vehicle)
+ unparkVehicle()
+ getType()

### Parking floor
- id
- spots = [parkingSpots]
---------------
+ getAvailableSpots()

### entryPanel
- id
- ParkingLot
- Vehicle
-------
+ processEntry(vehicle)

### ticket
- id
- entryTime
- exitTime
- spot
- vehicle
----------
+ setEntryTime()
+ setExitTime()
+ getEntryTime()
+ getExitTime()
+ getDurationsInHours()

### paymentProcessor
- Rates
--------
- CalculateFee(ticket)
+ processPayment(amount)

### exitPanel
- id
- parkingLot
- paymentProcessor
--------
+ processExit

### parkingLot
- id
- name
- floors
-------
+ checkIn
+ checkOut