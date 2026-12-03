import { Game, GameFramework } from "./index.ts";

// Oberklasse
class Form {
    constructor(
        protected x: number,
        protected y: number,
        protected farbe: string,
        protected vx: number,
        protected vy: number
    ) {}

    public update(dt: number): void {
        this.x += this.vx * dt;
        this.y += this.vy * dt;

        if (this.x < 0 || this.x > 700) this.vx *= -1;
        if (this.y < 0 || this.y > 500) this.vy *= -1;
    }
}

// Unterklasse Rectangle
class Rectangle extends Form {
    public render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = this.farbe;
        ctx.fillRect(this.x, this.y, 100, 60);
    }
}

// Unterklasse Viereck
class Viereck extends Form {
    public render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = this.farbe;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x + 100, this.y);
        ctx.lineTo(this.x + 130, this.y + 70);
        ctx.lineTo(this.x + 30, this.y + 90);
        ctx.closePath();
        ctx.fill();
    }
}

// Hauptklasse
class MyGame extends Game {
    private rectangle = new Rectangle(50, 50, "red", 100, 100);
    private viereck = new Viereck(300, 200, "blue", -120, 90);

    init(): void {}

    update(dt: number): void {
        this.rectangle.update(dt);
        this.viereck.update(dt);
    }

    render(ctx: CanvasRenderingContext2D): void {
        ctx.clearRect(0, 0, 800, 600);
        this.rectangle.render(ctx);
        this.viereck.render(ctx);
    }
}

// Spiel starten
new GameFramework(new MyGame(), 800, 600, "canvas").start();