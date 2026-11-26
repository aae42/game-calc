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

let wakeLock = null;

async function keepScreenAwake() {
  // 1. Silently exit if the browser doesn't support the API
  if (!('wakeLock' in navigator)) return;

  try {
    wakeLock = await navigator.wakeLock.request('screen');
  } catch {
    // 2. Silently ignore rejections (e.g., low battery mode, HTTP instead of HTTPS, or permissions policy)
  }
}

// Activate on load
keepScreenAwake();

// Re-activate when returning to the tab
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    keepScreenAwake();
  }
});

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
