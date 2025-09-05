export function isSameMonth(date: Date | string, comparison: Date | string) {
    const d = date instanceof Date ? date : new Date(date);
    const c = comparison instanceof Date ? comparison : new Date(comparison);
    return (
        d.getFullYear() === c.getFullYear() &&
        d.getMonth() === c.getMonth()
    );
}
