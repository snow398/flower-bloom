export function getCurrentDateTime(): Date {
    return new Date();
}

export function addMinutesToDate(date: Date, minutes: number): Date {
    return new Date(date.getTime() + minutes * 60000);
}

export function formatDate(date: Date): string {
    return date.toLocaleString();
}

export function calculateBloomTime(hours: number, minutes: number): Date {
    const currentDateTime = getCurrentDateTime();
    const totalMinutes = hours * 60 + minutes;
    return addMinutesToDate(currentDateTime, totalMinutes);
}

export function calculateRainbowDayBloomTime(rainbowDay: Date): Date {
    const currentDateTime = getCurrentDateTime();
    const timeDifference = rainbowDay.getTime() - currentDateTime.getTime();
    return new Date(currentDateTime.getTime() + timeDifference);
}