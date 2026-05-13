var myGameArea = {
    canvas : document.createElement("canvas"), // crea un elemento canvas dinamico
    frameNo: 0, // conta i frame trascorsi
    start : function() { // inizializza l'area di gioco
        this.canvas.width = 1000; // imposta larghezza canvas
        this.canvas.height = 400; // imposta altezza canvas
        this.context = this.canvas.getContext("2d"); // ottiene il contesto di disegno
        var gameContainer = document.getElementById("gameContainer"); // seleziona il contenitore nel DOM
        gameContainer.insertBefore(this.canvas, gameContainer.firstChild); // inserisce il canvas nel DOM
        this.frameNo = 0; // azzera il contatore dei frame
        // Chiama la funzione updateGameArea ogni 20 millisecondi
        this.interval = setInterval(updateGameArea, 20); // avvia il loop di gioco
    },
    draw: function(component) { // disegna un componente rettangolare
        this.context.fillStyle = component.color; // imposta il colore di riempimento
        this.context.fillRect(component.x, component.y, component.width, component.height); // disegna il rettangolo
    },
    clear: function() { // pulisce il canvas
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height); // cancella tutto il canvas
    },
    drawGameObject: function(gameObject) { // disegna un oggetto con immagine
        this.context.drawImage(
          gameObject.image,
          gameObject.x,
          gameObject.y,
          gameObject.width,
          gameObject.height
        ); // disegna l'immagine dell'oggetto
    },
    stop : function() { // ferma il loop di gioco
        clearInterval(this.interval); // cancella l'intervallo
    }
};
