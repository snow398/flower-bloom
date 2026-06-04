export function calculateBloomTime(hours: number, minutes: number): Date {
    const currentDate = new Date();
    currentDate.setHours(currentDate.getHours() + hours);
    currentDate.setMinutes(currentDate.getMinutes() + minutes);
    return currentDate;
}

export function calculateRainbowDayBloomTime(rainbowDay: Date, hours: number, minutes: number): Date {
    const bloomDate = new Date(rainbowDay);
    bloomDate.setHours(bloomDate.getHours() - hours);
    bloomDate.setMinutes(bloomDate.getMinutes() - minutes);
    return bloomDate;
}