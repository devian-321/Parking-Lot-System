import { Ticket } from "./ticket";


export class PaymentProcessor {
    public calculateFee(ticket: Ticket): number {
        const durationInHours = (new Date().getTime() - ticket.entryTime.getTime()) / (1000 * 60 * 60);
        return Math.ceil(durationInHours) * 5;
    }

    public processPayment(amount: number): boolean {
        console.log(`Processing payment of $${amount}...`);
        console.log('Payment successful.');
        return true;
    }
}