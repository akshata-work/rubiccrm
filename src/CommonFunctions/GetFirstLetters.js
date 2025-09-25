

export const GetFirstLetters = (info_val) => {
  if (!info_val || typeof info_val !== 'string') {
    return '-';
  }

  const words = info_val.trim().split(/\s+/); // split by spaces, remove extra spaces

  if (words.length === 1) {
    return words[0].charAt(0);
  } else if (words.length >= 2) {
    return words[0].charAt(0) + words[1].charAt(0);
  }

  return '';
};
