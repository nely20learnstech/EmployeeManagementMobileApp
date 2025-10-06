export const formatNumber = (number: number) => {
    const formattedNumber = new Intl.NumberFormat().format(number)
  return formattedNumber
}

