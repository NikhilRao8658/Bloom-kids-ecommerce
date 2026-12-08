import { useState } from 'react'
import Modal from '../common/Modal'
import { cn } from '../../utils/format'

const baby = [
  ['0-3M', '56–62', '40–42', '3–6'],
  ['3-6M', '62–68', '42–44', '6–8'],
  ['6-12M', '68–80', '44–47', '8–10'],
  ['12-18M', '80–86', '47–49', '10–12'],
  ['18-24M', '86–92', '49–51', '12–13'],
]
const kids = [
  ['2-3Y', '92–98', '52–54', '50–51'],
  ['3-4Y', '98–104', '54–56', '51–52'],
  ['4-5Y', '104–110', '56–58', '52–54'],
  ['5-6Y', '110–116', '58–60', '54–56'],
  ['6-7Y', '116–122', '60–62', '56–57'],
  ['7-8Y', '122–128', '62–64', '57–59'],
  ['8-9Y', '128–134', '64–67', '59–61'],
  ['9-10Y', '134–140', '67–70', '61–63'],
  ['10-11Y', '140–146', '70–73', '63–65'],
  ['11-12Y', '146–152', '73–76', '65–67'],
]

export default function SizeGuideModal({ open, onClose }) {
  const [tab, setTab] = useState('kids')
  const rows = tab === 'baby' ? baby : kids
  return (
    <Modal open={open} onClose={onClose} title="Size Guide" size="lg">
      <p className="mb-5 text-sm text-ink-soft">Measurements are in centimetres. If your little one is between sizes, we recommend sizing up — they grow fast!</p>
      <div className="mb-5 inline-flex rounded-full bg-white p-1 shadow-sm">
        {['baby', 'kids'].map((t) => (
          <button key={t} onClick={() => setTab(t)} className={cn('rounded-full px-5 py-2 text-sm font-semibold capitalize transition', tab === t ? 'bg-ink text-white' : 'text-ink-soft hover:text-ink')}>
            {t === 'baby' ? 'Baby (0–24M)' : 'Kids (2–12Y)'}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[420px] text-sm">
          <thead className="bg-blush/50 text-left text-xs uppercase tracking-wider">
            <tr>
              <th className="px-4 py-3">Size</th>
              <th className="px-4 py-3">Height</th>
              <th className="px-4 py-3">Chest</th>
              <th className="px-4 py-3">{tab === 'baby' ? 'Weight (kg)' : 'Waist'}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]} className="border-t border-line">
                {r.map((c, i) => <td key={i} className={cn('px-4 py-3', i === 0 && 'font-semibold')}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-5 text-xs text-muted">Tip: measure chest around the fullest part, under the arms. Height is measured without shoes.</p>
    </Modal>
  )
}
