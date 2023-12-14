let eventGuid = 0
let todayStr = new Date().toISOString().replace(/T.*$/, '') // YYYY-MM-DD of today

export const events = [
  {
    id: createEventId(),
    title: 'Active',
    extendedProps: {
      info: 'test',
      // title2: item?.rate
    },
    start: todayStr
  },
]

export function createEventId() {
  return String(eventGuid++)
}