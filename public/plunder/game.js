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
  if (!('wakeLock' in navigator)) {
    console.warn('Screen Wake Lock API is not supported in this browser.');
    return;
  }

  try {
    wakeLock = await navigator.wakeLock.request('screen');
  } catch (err) {
    // Fails if battery is critically low or OS power-saving mode blocks it
    console.error(`Wake Lock failed: ${err.name} - ${err.message}`);
  }
}

// 1. Activate immediately when the page loads
keepScreenAwake();

// 2. Re-activate if the user switches tabs/apps and comes back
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
