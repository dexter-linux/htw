let hearts = [];

function setup() {
    let canvas = createCanvas(windowWidth, windowHeight);
    canvas.parent('canvas-container');
}

function draw() {
    clear();
    if (frameCount % 15 == 0) {
        hearts.push(new Heart(random(width), height + 50));
    }
    for (let i = hearts.length - 1; i >= 0; i--) {
        hearts[i].update();
        hearts[i].show();
        if (hearts[i].y < -100) hearts.splice(i, 1);
    }
}

class Heart {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = random(5, 15);
        this.speed = random(1, 2.5);
    }
    update() {
        this.y -= this.speed;
        this.x += sin(frameCount * 0.05) * 0.5;
    }
    show() {
        noStroke();
        fill(217, 4, 41, 100);
        ellipse(this.x, this.y, this.size);
        // Small glow effect
        fill(217, 4, 41, 40);
        ellipse(this.x, this.y, this.size * 2);
    }
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}