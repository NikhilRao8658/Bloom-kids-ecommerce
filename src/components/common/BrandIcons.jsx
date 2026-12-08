// Simple inline brand marks (lucide-react no longer ships brand icons).
export const InstagramIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
)
export const FacebookIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z" /></svg>
)
export const PinterestIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2.5a9.5 9.5 0 0 0-3.5 18.3c-.1-.8-.2-2 0-2.8l1.1-4.8s-.3-.6-.3-1.4c0-1.3.8-2.3 1.7-2.3.8 0 1.2.6 1.2 1.3 0 .8-.5 2-.8 3.1-.2.9.5 1.7 1.4 1.7 1.7 0 3-1.8 3-4.4 0-2.3-1.6-3.9-4-3.9-2.7 0-4.3 2-4.3 4.2 0 .8.3 1.7.7 2.2.1.1.1.2.1.3l-.3 1.1c0 .2-.2.2-.4.1-1.2-.6-2-2.4-2-3.8 0-3.1 2.3-6 6.5-6 3.4 0 6.1 2.4 6.1 5.7 0 3.4-2.1 6.1-5.1 6.1-1 0-1.9-.5-2.3-1.1l-.6 2.4c-.2.9-.8 2-1.2 2.6A9.5 9.5 0 1 0 12 2.5z" /></svg>
)
export const YoutubeIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z" /></svg>
)

export function PaymentBadges() {
  const items = [
    { label: 'VISA', cls: 'text-[#1A1F71] italic font-black tracking-tight' },
    { label: 'Mastercard', custom: true },
    { label: 'RuPay', cls: 'text-[#097A44] font-black italic' },
    { label: 'UPI', cls: 'text-[#5F259F] font-black italic' },
    { label: 'COD', cls: 'text-ink font-bold' },
  ]
  return (
    <ul className="flex flex-wrap items-center gap-2" aria-label="Accepted payment methods">
      {items.map((i) => (
        <li key={i.label} className="flex h-8 min-w-[52px] items-center justify-center rounded-md bg-white px-2.5 text-[11px] shadow-sm" title={i.label}>
          {i.custom ? (
            <span className="flex items-center" aria-label="Mastercard">
              <span className="h-4 w-4 rounded-full bg-[#EB001B]" />
              <span className="-ml-1.5 h-4 w-4 rounded-full bg-[#F79E1B] mix-blend-multiply" />
            </span>
          ) : (
            <span className={i.cls}>{i.label}</span>
          )}
        </li>
      ))}
    </ul>
  )
}
