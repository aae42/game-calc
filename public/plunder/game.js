function randomElementFrom(array) {
  const random = Math.floor(Math.random() * array.length);
  return array[random];
}

function triggerVibration(pattern = 200) {
  // 1. Check if the API exists and call it safely using optional chaining
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    try {
      // 2. Pass a single duration (ms) or an array of [vibrate, pause, vibrate...]
      return navigator.vibrate(pattern);
    } catch (error) {
      console.warn("Vibration blocked or failed:", error);
    }
  }
  return false;
}

export function getRandomCoords() {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
  const letters = 'ABCDEFGHIJKL'.split('');
  return {
    letter: randomElementFrom(letters),
    number: randomElementFrom(numbers),
  };
}

export function spin() {
  const coords = getRandomCoords();
  console.log(coords);
  triggerVibration();
  document.getElementById("spinOutput").innerHTML = coords.letter + " • " + coords.number;
}
