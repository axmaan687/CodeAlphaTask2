import { useEffect } from 'react'
import Display from './Display'
import Button  from './Button'
import { useCalculator } from '../hooks/useCalculator'
import './Calculator.css'

/* ─── Button Layout Config ────────────────────────── */
// variant: 'num' | 'op' | 'eq' | 'clear'
// wide: spans 2 columns
const BUTTONS = [
  { id: 'ac',   label: 'AC',  variant: 'clear', action: 'clear'       },
  { id: 'sign', label: '+/−', variant: 'clear', action: 'toggleSign'  },
  { id: 'pct',  label: '%',   variant: 'clear', action: 'percent'     },
  { id: 'div',  label: '÷',   variant: 'op',    action: 'op:÷'        },

  { id: '7',    label: '7',   variant: 'num',   action: 'digit:7'     },
  { id: '8',    label: '8',   variant: 'num',   action: 'digit:8'     },
  { id: '9',    label: '9',   variant: 'num',   action: 'digit:9'     },
  { id: 'mul',  label: '×',   variant: 'op',    action: 'op:×'        },

  { id: '4',    label: '4',   variant: 'num',   action: 'digit:4'     },
  { id: '5',    label: '5',   variant: 'num',   action: 'digit:5'     },
  { id: '6',    label: '6',   variant: 'num',   action: 'digit:6'     },
  { id: 'sub',  label: '−',   variant: 'op',    action: 'op:−'        },

  { id: '1',    label: '1',   variant: 'num',   action: 'digit:1'     },
  { id: '2',    label: '2',   variant: 'num',   action: 'digit:2'     },
  { id: '3',    label: '3',   variant: 'num',   action: 'digit:3'     },
  { id: 'add',  label: '+',   variant: 'op',    action: 'op:+'        },

  { id: 'bk',   label: '⌫',   variant: 'num',   action: 'backspace'   },
  { id: '0',    label: '0',   variant: 'num',   action: 'digit:0'     },
  { id: 'dot',  label: '.',   variant: 'num',   action: 'decimal'     },
  { id: 'eq',   label: '=',   variant: 'eq',    action: 'equals'      },
]

/* ─── Keyboard map ────────────────────────────────── */
const KEY_MAP = {
  '0':'digit:0','1':'digit:1','2':'digit:2','3':'digit:3','4':'digit:4',
  '5':'digit:5','6':'digit:6','7':'digit:7','8':'digit:8','9':'digit:9',
  '.':'decimal',',':'decimal',
  '+':'op:+','-':'op:−','*':'op:×','/':'op:÷',
  'Enter':'equals','=':'equals',
  'Backspace':'backspace','Delete':'clear','Escape':'clear',
  '%':'percent',
}

export default function Calculator() {
  const calc = useCalculator()

  /* ── Dispatch action string ── */
  const dispatch = (action) => {
    if (!action) return
    if (action.startsWith('digit:'))  { calc.inputDigit(action.split(':')[1]);    return }
    if (action.startsWith('op:'))     { calc.handleOperator(action.split(':')[1]); return }
    switch (action) {
      case 'decimal':    calc.inputDecimal();    break
      case 'equals':     calc.handleEquals();    break
      case 'clear':      calc.handleClear();     break
      case 'toggleSign': calc.handleToggleSign(); break
      case 'percent':    calc.handlePercent();   break
      case 'backspace':  calc.handleBackspace(); break
      default: break
    }
  }

  /* ── Keyboard support ── */
  useEffect(() => {
    const onKey = (e) => {
      const action = KEY_MAP[e.key]
      if (action) {
        e.preventDefault()
        dispatch(action)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [calc]) // re-bind when calc updates

  return (
    <div className="calculator" role="application" aria-label="Calculator">
      {/* Top edge glow */}
      <div className="calculator__edge-glow" aria-hidden="true" />

      <Display value={calc.display} expression={calc.expression} />

      <div className="calculator__grid" role="group" aria-label="Calculator buttons">
        {BUTTONS.map((btn) => (
          <Button
            key={btn.id}
            label={btn.label}
            variant={btn.variant}
            wide={btn.wide}
            onClick={() => dispatch(btn.action)}
          />
        ))}
      </div>
    </div>
  )
}