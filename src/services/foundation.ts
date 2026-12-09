const FOUNDATION_DATE = new Date(2020, 9, 19); // 19 октября 2020

export function getYearsSinceFoundation(now = new Date()): number {
    let years = now.getFullYear() - FOUNDATION_DATE.getFullYear();

    const hasAnniversaryPassed =
        now.getMonth() > FOUNDATION_DATE.getMonth() ||
        (now.getMonth() === FOUNDATION_DATE.getMonth() &&
            now.getDate() >= FOUNDATION_DATE.getDate());

    if (!hasAnniversaryPassed) years -= 1;
    return years;
}

export function pluralizeYears(n: number): string {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return 'год';
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'года';
    return 'лет';
}