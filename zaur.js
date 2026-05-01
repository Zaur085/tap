unction capitalizeWords(text) {
  var sozler = text.split(" ");
  var netice = "";

  for (var i = 0; i < sozler.length; i++) {
    var soz = sozler[i];

    if (soz.length > 0) {
      netice += soz[0].toUpperCase() + soz.slice(1) + " ";
    }
  }

  return netice.trim();
}

// test
console.log(capitalizeWords("hello my name is harry"));