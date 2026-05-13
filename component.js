function component(width, height, color, x, y, type) { // costruttore per un componente di gioco
    this.type = type; // tipo di componente (testo o rettangolo)
    this.width = width; // larghezza del componente
    this.height = height; // altezza del componente
    this.speedX = 0; // velocità orizzontale iniziale
    this.speedY = 0;    // velocità verticale iniziale
    this.x = x; // posizione orizzontale iniziale
    this.y = y;    // posizione verticale iniziale
    this.update = function() { // aggiorna la visualizzazione del componente
        ctx = myGameArea.context; // usa il contesto del canvas di gioco
        if (this.type == "text") { // se è un componente testo
            ctx.font = this.width + " " + this.height; // imposta font e dimensione
            ctx.fillStyle = color; // imposta colore del testo
            ctx.fillText(this.text, this.x, this.y); // disegna il testo
        } else {
            ctx.fillStyle = color; // imposta colore del rettangolo
            ctx.fillRect(this.x, this.y, this.width, this.height); // disegna il rettangolo
        }
    }
    this.newPos = function() { // aggiorna la posizione del componente
        this.x += this.speedX; // sposta in orizzontale
        this.y += this.speedY;        // sposta in verticale
    }
    this.crashWith = function(otherobj) { // controlla la collisione con un altro oggetto
        var myleft = this.x; // lato sinistro del componente
        var myright = this.x + (this.width); // lato destro del componente
        var mytop = this.y; // lato superiore del componente
        var mybottom = this.y + (this.height); // lato inferiore del componente
        var otherleft = otherobj.x; // lato sinistro dell'altro oggetto
        var otherright = otherobj.x + (otherobj.width); // lato destro dell'altro oggetto
        var othertop = otherobj.y; // lato superiore dell'altro oggetto
        var otherbottom = otherobj.y + (otherobj.height); // lato inferiore dell'altro oggetto
        var crash = true; // assume collisione
        if ((mybottom < othertop) || (mytop > otherbottom) || (myright < otherleft) || (myleft > otherright)) {
            crash = false; // non c'è collisione se i rettangoli non si sovrappongono
        }
        return crash; // restituisce true se c'è collisione
    }
}
