import { isSameMonth } from './isSameMonth'

export function isSameDate(date: Date | string, comparison: Date | string) {
    const d = date instanceof Date ? date : new Date(date)
    const c = comparison instanceof Date ? comparison : new Date(comparison)
    return (
        isSameMonth(d, c) && d.getDate() === c.getDate()
    )
}
