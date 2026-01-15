export const randomUtils = () => {
  const currentTime = new Date().getTime()
  const randomValue = Math.random() * currentTime
  return randomValue
}
