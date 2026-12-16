import { Game, GameFramework, type GameObject } from "./index.ts";

export class Shape implements GameObject {
    constructor(
        public x: number,
        public y: number,
        public width: number,
        public height: number,
        protected color: string,
        protected vx: number,
        protected vy: number,
    ) {}

    update(dt: number): void {
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        if (this.x < 0) {
            this.x = 0;
            this.vx = Math.abs(this.vx);
        }
        if (this.x + this.width > 800) {
            this.x = 800 - this.width;
            this.vx = -Math.abs(this.vx);
        }
        if (this.y < 0) {
            this.y = 0;
            this.vy = Math.abs(this.vy);
        }
        if (this.y + this.height > 600) {
            this.y = 600 - this.height;
            this.vy = -Math.abs(this.vy);
        }
    }

    render(_ctx: CanvasRenderingContext2D): void {}
}

export class Rectangle extends Shape {
    constructor(x: number, y: number, color: string, vx: number, vy: number) {
        super(x, y, 80, 50, color, vx, vy);
    }

    render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}

export class Circle extends Shape {
    private r = 30;

    constructor(x: number, y: number, color: string, vx: number, vy: number) {
        super(x, y, 60, 60, color, vx, vy);
    }

    render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x + this.r, this.y + this.r, this.r, 0, Math.PI * 2);
        ctx.fill();
    }
}

export class MyGame extends Game {
    private rectangles: Rectangle[] = [];
    private circles: Circle[] = [];

    init(): void {
        const colors = ["red", "green", "blue", "orange"];
        for (let i = 0; i < 4; i++) {
            this.rectangles.push(
                new Rectangle(40 + i * 85, 50 + (i % 2) * 120, colors[i], 100 + i * 10, 90),
            );
        }
        this.circles.push(new Circle(200, 300, "crimson", 120, -100));
        this.circles.push(new Circle(500, 200, "navy", -110, 110));
    }

    update(dt: number): void {
        for (const obj of [...this.rectangles, ...this.circles] as GameObject[]) {
            obj.update?.(dt);
        }
    }

    render(ctx: CanvasRenderingContext2D): void {
        ctx.clearRect(0, 0, 800, 600);
        for (const obj of [...this.rectangles, ...this.circles] as GameObject[]) {
            obj.render?.(ctx);
        }
    }
}

if (typeof document !== "undefined" && document.getElementById("canvas")) {
    new GameFramework(new MyGame(), 800, 600, "canvas").start();
}