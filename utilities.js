function moveup() { // muove l'oggetto verso l'alto
    animatedObject.speedY = -1; 
}

function movedown() { // muove l'oggetto verso il basso
    animatedObject.speedY = 1; 
}

function moveleft() { // muove l'oggetto a sinistra
    animatedObject.speedX = -1; 
}

function moveright() { // muove l'oggetto a destra
    animatedObject.speedX = 1; 
}

function clearmove() { // ferma ogni movimento dell'oggetto
    animatedObject.speedX = 0; 
    animatedObject.speedY = 0; 
}
