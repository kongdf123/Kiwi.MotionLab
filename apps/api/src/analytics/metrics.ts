export function average(values: number[]) {
  if (!values.length) return 0

  return values.reduce((a, b) => a + b, 0) / values.length
}

export function peak(values: number[]) {
  return values.length ? Math.max(...values) : 0
}

export function fatigue(values: number[]) {
  if (values.length < 10) return 0

  const head = average(values.slice(0, 5))

  const tail = average(values.slice(-5))

  return Number((((head - tail) / head) * 100).toFixed(1))
}
