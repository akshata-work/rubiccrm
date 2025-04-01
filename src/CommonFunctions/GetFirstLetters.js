

export const  GetFirstLetters = (info_val) => {
  // Check if the input is a valid non-empty string
  if (!info_val || typeof info_val !== 'string') {
    return '';  // Or you can handle this differently (e.g., throw an error)
  }

  // Split the string into words
  const words = info_val.split(' ').filter(Boolean);  // .filter(Boolean) to remove empty strings

  // Handle cases where there's one or two words
  if (words.length === 1) {
    return words[0].charAt(0);  // Return the first letter of the single word
  } else if (words.length === 2) {
    return words[0].charAt(0) + words[1].charAt(0);  // Return first letters of both words
  } else {
    return '';  // If there are more than two words, you can decide how to handle this case.
  }
}
