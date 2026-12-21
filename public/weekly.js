// 用 UTC 对纯日期做加减，避免夏令时改变一天的长度。
export function shiftDate(date, days) {
  const value = new Date(date)
  value.setUTCDate(value.getUTCDate() + days)
  return value.toISOString().slice(0, 10)
}

const weekday = date => (new Date(date).getUTCDay() + 6) % 7

export function weekOf(date, records) {
  const monday = shiftDate(date, -weekday(date))
  const days = Array.from({ length: 7 }, (_, index) => ({
    date: shiftDate(monday, index), entries: []
  }))
  for (const row of records) {
    const day = days[weekday(row.date)]
    if (day.date >= row.date && day.date <= (row.fields.until || row.date)) day.entries.push(row)
  }
  for (const day of days) {
    day.entries.sort((a, b) => (a.fields.start || '').localeCompare(b.fields.start || ''))
  }
  return days
}
