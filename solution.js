// Function to format a list of names / Funktion zum Formatieren einer Namensliste
// Takes an array of objects with name properties / Nimmt ein Array von Objekten mit Name-Eigenschaften
// Returns a formatted string / Gibt eine formatierte Zeichenkette zurück
function list(names) {
  // If the array is empty, return empty string / Wenn das Array leer ist, gib eine leere Zeichenkette zurück
  if (names.length === 0) {
    return "";
  }

  // If there's only one name, return it / Wenn es nur einen Namen gibt, gib ihn zurück
  if (names.length === 1) {
    return names[0].name;
  }

  // If there are two names, join them with ' & ' / Wenn es zwei Namen gibt, verbinde sie mit ' & '
  if (names.length === 2) {
    return `${names[0].name} & ${names[1].name}`;
  }

  // For three or more names / Für drei oder mehr Namen
  // Extract all names except the last one / Extrahiere alle Namen außer dem letzten
  const allButLast = names.slice(0, -1).map((person) => person.name);

  // Get the last name / Hole den letzten Namen
  const lastName = names[names.length - 1].name;

  // Join all but last with commas, then add ' & ' and the last name / Verbinde alle außer dem letzten mit Kommas, dann füge ' & ' und den letzten Namen hinzu
  return `${allButLast.join(", ")} & ${lastName}`;
}

// Test cases / Testfälle
console.log(list([{ name: "Bart" }, { name: "Lisa" }, { name: "Maggie" }, { name: "Homer" }])); // Expected: 'Bart, Lisa, Maggie & Homer' / Erwartet: 'Bart, Lisa,  Maggie & Homer'
console.log(list([{ name: "Bart" }, { name: "Lisa" }, { name: "Maggie" }])); // Expected: 'Bart, Lisa & Maggie' / Erwartet: 'Bart, Lisa & Maggie'
console.log(list([{ name: "Bart" }, { name: "Lisa" }])); // Expected: 'Bart & Lisa' / Erwartet: 'Bart & Lisa'
console.log(list([{ name: "Bart" }])); // Expected: 'Bart' / Erwartet: 'Bart'
console.log(list([])); // Expected: '' / Erwartet: ''