export class RainbowDayCalculator {
    private currentDate: Date;

    constructor() {
        this.currentDate = new Date();
    }

    public calculateBloomTimeForRainbowDay(rainbowDay: Date): Date {
        const daysUntilRainbowDay = this.calculateDaysUntilRainbowDay(rainbowDay);
        return this.addDays(this.currentDate, daysUntilRainbowDay);
    }

    private calculateDaysUntilRainbowDay(rainbowDay: Date): number {
        const timeDiff = rainbowDay.getTime() - this.currentDate.getTime();
        const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
        return daysDiff >= 0 ? daysDiff : 0; // Ensure non-negative
    }

    private addDays(date: Date, days: number): Date {
        const result = new Date(date);
        result.setDate(result.getDate() + days);
        return result;
    }

    public getPlantsForRainbowDay(rainbowDay: Date): string[] {
        // Placeholder for plant selection logic based on the rainbow day
        // This should return an array of plant names that can bloom on the specified rainbow day
        return ["Rose", "Tulip", "Daisy"]; // Example plants
    }
}