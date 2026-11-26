
import { Game, GameFramework } from "./index.ts";

class MyGame extends Game {
    private rects = [
        { x: 0, y: 0, vx: 100, vy: 100, color: "red" },
        { x: 300, y: 100, vx: -120, vy: 90, color: "blue" }
    ];

    init(): void {}

    update(dt: number): void {
        for (const r of this.rects) {
            r.x += r.vx * dt;
            r.y += r.vy * dt;
            if (r.x < 0 || r.x > 750) {
                r.vx = -r.vx;
                r.x = Math.max(0, Math.min(750, r.x));
            }
            if (r.y < 0 || r.y > 550) {
                r.vy = -r.vy;
                r.y = Math.max(0, Math.min(550, r.y));
            }
        }
    }

    render(ctx: CanvasRenderingContext2D): void {
        ctx.clearRect(0, 0, 800, 600);
        for (const r of this.rects) {
            ctx.fillStyle = r.color;
            ctx.fillRect(r.x, r.y, 50, 50);
        }
    }
}

const game = new MyGame();
const framework = new GameFramework(game, 800, 600, "canvas");
framework.start();
console.log("test");