export const roundNumber = (num: number) => {
  return parseFloat(num.toString().replace(/(\.[0-9]*[1-9])0+$/, '$1'))
}
