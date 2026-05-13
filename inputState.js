// Funzioni di movimento (vengono chiamate dai tuoi pulsanti HTML)
var inputState = {
  up: false, // stato tasto su
  down: false, // stato tasto giù
  left: false, // stato tasto sinistra
  right: false // stato tasto destra
};

function startMove(direction) { // attiva la direzione di movimento
  inputState[direction] = true; // imposta il flag della direzione true
  updateMovement(); // aggiorna la velocità in base allo stato
}

function stopMove(direction) { // disattiva la direzione di movimento
  inputState[direction] = false; // imposta il flag della direzione false
  updateMovement(); // aggiorna la velocità in base allo stato
}

function stopAllMoves() { // ferma tutti i movimenti
  inputState.up = false; // disattiva il movimento su
  inputState.down = false; // disattiva il movimento giù
  inputState.left = false; // disattiva il movimento sinistra
  inputState.right = false; // disattiva il movimento destra
  updateMovement(); // aggiorna la velocità dell'oggetto
}

function updateMovement() { // aggiorna la velocità dell'oggetto animato
  var vx = 0; // velocità orizzontale temporanea
  var vy = 0; // velocità verticale temporanea

  if (inputState.left) vx = -3; // se si muove a sinistra, imposta vx negativo
  if (inputState.right) vx = 3; // se si muove a destra, imposta vx positivo
  if (inputState.up) vy = -3; // se si muove in alto, imposta vy negativo
  if (inputState.down) vy = 3; // se si muove in basso, imposta vy positivo

  animatedObject.speedX = vx; // aggiorna la velocità orizzontale dell'oggetto
  animatedObject.speedY = vy; // aggiorna la velocità verticale dell'oggetto
  animatedObject.isMoving = vx !== 0 || vy !== 0; // indica se l'oggetto si sta muovendo

  if (!animatedObject.isMoving) { // se l'oggetto è fermo
    animatedObject.contaFrame = 0; // azzera il contatore di frame
    animatedObject.actualFrame = 0; // riporta il frame all'inizio
    animatedObject.image = animatedObject.imageList[0]; // usa la prima immagine
  }
}
