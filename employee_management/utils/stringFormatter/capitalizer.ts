export const capitalizer = (word: string) => {
  if(word === undefined || word === '')
    return
  
  const capitalizedWord = word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
  return capitalizedWord
}