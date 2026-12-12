/** Date and time in Kampala (EAT, UTC+3) for emails, e.g. "13 Dec 2026, 09:41 EAT". CHG-2026-12-13-01 */
export function kampalaTime(d = new Date()): string {
  return new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Kampala', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).format(d) + ' EAT'
}
