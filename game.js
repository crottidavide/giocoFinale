var myObstacles = []; // array che conterrà gli ostacoli del gioco
var myScore; // variabile che conterrà il componente del punteggio

function startGame() { // funzione chiamata per iniziare il gioco
    myScore = new component("30px", "Consolas", "black", 280, 40, "text"); // crea il componente testo del punteggio
    myGameArea.start(); // avvia l'area di gioco e il canvas
    animatedObject.loadImages(); // carica le immagini dell'oggetto animato
    window.addEventListener('mouseup', stopAllMoves); // ferma il movimento al rilascio del mouse
    window.addEventListener('touchend', stopAllMoves); // ferma il movimento al termine del touch
}

// Questa è la funzione che gira in loop
function updateGameArea() {
    var x, height, gap, minHeight, maxHeight, minGap, maxGap; // variabili locali per gli ostacoli
    for (i = 0; i < myObstacles.length; i += 1) { // cicla sugli ostacoli
        if (animatedObject.crashWith(myObstacles[i])) { // verifica collisione
            myGameArea.stop(); // ferma il gioco in caso di collisione
            return; // esce dalla funzione
        } 
    }
    myGameArea.clear(); // pulisce il canvas per il nuovo frame
    myGameArea.frameNo += 1; // aumenta il contatore dei frame
    if (myGameArea.frameNo == 1 || everyinterval(50)) { // crea nuovi ostacoli ogni tot frame
        x = myGameArea.canvas.width; // posizione iniziale orizzontale degli ostacoli
        minHeight = 150; // altezza minima ostacolo
        maxHeight = 200; // altezza massima ostacolo
        height = Math.floor(Math.random()*(maxHeight-minHeight+1)+minHeight); // genera altezza casuale
        width = 50; // larghezza fissa dell'ostacolo
        minGap = 50; // gap minimo fra ostacoli
        maxGap = 200; // gap massimo fra ostacoli
        gap = Math.floor(Math.random()*(maxGap-minGap+1)+minGap); // genera gap casuale
        myObstacles.push(new component(10, height, "lightgreen", x, 0)); // aggiunge l'ostacolo superiore
        myObstacles.push(new component(10, x - height - gap, "lightgreen", x, height + gap)); // aggiunge l'ostacolo inferiore
        
    }
    for (i = 0; i < myObstacles.length; i += 1) { // aggiorna ogni ostacolo
        myObstacles[i].speedX = -5; // sposta l'ostacolo verso sinistra
        myObstacles[i].newPos(); // aggiorna la posizione dell'ostacolo
        myObstacles[i].update(); // disegna l'ostacolo
    }
    myScore.text="SCORE: " + myGameArea.frameNo; // aggiorna il testo del punteggio
    myScore.update(); // disegna il punteggio
    myGameArea.drawGameObject(animatedObject); // disegna l'oggetto animato
    animatedObject.newPos(); // aggiorna la posizione dell'oggetto animato
    animatedObject.update(); // aggiorna l'animazione dell'oggetto
}

function everyinterval(n) { // verifica se il frame corrente è multiplo di n
    if ((myGameArea.frameNo / n) % 1 == 0) {return true;} // true se è multiplo
    return false; // altrimenti false
}
