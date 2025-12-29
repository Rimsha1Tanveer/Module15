let intervalId = null;
let clickCount = 0;

function toggleRandom() {
  clickCount++;

  // Even click → start changing
  if (clickCount % 2 === 0) {
    intervalId = setInterval(() => {
      let randomNum = Math.floor(Math.random() * 10) + 1;
      document.getElementById("number").innerHTML = randomNum;
    }, 500);
  } 
  // Odd click → stop changing
  else {
    clearInterval(intervalId);
  }
}
