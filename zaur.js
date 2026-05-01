function capitalizeWords(cumle) {
  return cumle
    .split(' ')
    .map(soz => soz.charAt(0).toUpperCase() + soz.slice(1))
    .join(' ');
}

// İstifadəsi:
console.log(capitalizeWords('hello my name is harry'));