class BloomCalculator {
    private currentDate: Date;

    constructor() {
        this.currentDate = new Date();
    }

    public calculateBloomTime(hours: number, minutes: number): Date {
        const bloomDate = new Date(this.currentDate);
        bloomDate.setHours(this.currentDate.getHours() + hours);
        bloomDate.setMinutes(this.currentDate.getMinutes() + minutes);
        return bloomDate;
    }

    public getCurrentDate(): Date {
        return this.currentDate;
    }
} 

export default BloomCalculator;