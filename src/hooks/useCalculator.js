import { useState, useCallback } from 'react'

/* ─── Helpers ─────────────────────────────────────── */
function applyOp(a, b, op) {
  switch (op) {
    case '+': return a + b
    case '−': return a - b
    case '×': return a * b
    case '÷': return b !== 0 ? a / b : null   // null = division-by-zero
    default:  return b
  }
}

function fmt(val) {
  if (val === null) return 'ERROR'
  // Avoid floating-point noise, cap decimals at 10
  const n = parseFloat(val.toFixed(10))
  // Scientific notation for very large / very small
  if (Math.abs(n) >= 1e13 || (Math.abs(n) < 1e-7 && n !== 0)) {
    return n.toExponential(4)
  }
  return String(n)
}

/* ─── Hook ────────────────────────────────────────── */
export function useCalculator() {
  const [display,          setDisplay]          = useState('0')
  const [expression,       setExpression]       = useState('')
  const [operator,         setOperator]         = useState(null)
  const [prevValue,        setPrevValue]        = useState(null)
  const [waitingForOp,     setWaitingForOp]     = useState(false)
  const [justEvaluated,    setJustEvaluated]    = useState(false)

  /* ── digit ── */
  const inputDigit = useCallback((digit) => {
    if (justEvaluated) {
      setDisplay(String(digit))
      setExpression('')
      setJustEvaluated(false)
      return
    }
    if (waitingForOp) {
      setDisplay(String(digit))
      setWaitingForOp(false)
    } else {
      setDisplay(prev => prev === '0' ? String(digit) : prev + digit)
    }
  }, [justEvaluated, waitingForOp])

  /* ── decimal ── */
  const inputDecimal = useCallback(() => {
    if (justEvaluated) {
      setDisplay('0.')
      setExpression('')
      setJustEvaluated(false)
      return
    }
    if (waitingForOp) {
      setDisplay('0.')
      setWaitingForOp(false)
      return
    }
    setDisplay(prev => prev.includes('.') ? prev : prev + '.')
  }, [justEvaluated, waitingForOp])

  /* ── operator ── */
  const handleOperator = useCallback((nextOp) => {
    const current = parseFloat(display)
    setJustEvaluated(false)

    if (prevValue !== null && operator && !waitingForOp) {
      const result = applyOp(prevValue, current, operator)
      const resultStr = fmt(result)
      setDisplay(resultStr)
      setPrevValue(result)
      setExpression(`${resultStr} ${nextOp}`)
    } else {
      setPrevValue(current)
      setExpression(`${display} ${nextOp}`)
    }

    setWaitingForOp(true)
    setOperator(nextOp)
  }, [display, prevValue, operator, waitingForOp])

  /* ── equals ── */
  const handleEquals = useCallback(() => {
    if (operator === null || prevValue === null) return
    const current = parseFloat(display)
    const result  = applyOp(prevValue, current, operator)
    const resultStr = fmt(result)

    setExpression(`${prevValue} ${operator} ${display} =`)
    setDisplay(resultStr)
    setPrevValue(null)
    setOperator(null)
    setWaitingForOp(false)
    setJustEvaluated(true)
  }, [display, prevValue, operator])

  /* ── clear ── */
  const handleClear = useCallback(() => {
    setDisplay('0')
    setExpression('')
    setPrevValue(null)
    setOperator(null)
    setWaitingForOp(false)
    setJustEvaluated(false)
  }, [])

  /* ── sign toggle ── */
  const handleToggleSign = useCallback(() => {
    setDisplay(prev => prev.startsWith('-') ? prev.slice(1) : '-' + prev)
  }, [])

  /* ── percent ── */
  const handlePercent = useCallback(() => {
    const val = parseFloat(display) / 100
    setDisplay(fmt(val))
    setJustEvaluated(true)
  }, [display])

  /* ── backspace ── */
  const handleBackspace = useCallback(() => {
    if (waitingForOp || justEvaluated) return
    setDisplay(prev =>
      prev.length <= 1 || (prev.length === 2 && prev.startsWith('-'))
        ? '0'
        : prev.slice(0, -1)
    )
  }, [waitingForOp, justEvaluated])

  return {
    display,
    expression,
    inputDigit,
    inputDecimal,
    handleOperator,
    handleEquals,
    handleClear,
    handleToggleSign,
    handlePercent,
    handleBackspace,
  }
}