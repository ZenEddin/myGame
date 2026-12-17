import { describe, expect, it } from "vitest";
import { Circle, Rectangle, Shape } from "./MyGame.ts";

describe("Shape, Rectangle und Circle", () => {
    it("setzt bei Rectangle Breite 80 und Hoehe 50", () => {
        const rect = new Rectangle(10, 20, "red", 100, 50);
        expect(rect.x).toBe(10);
        expect(rect.y).toBe(20);
        expect(rect.width).toBe(80);
        expect(rect.height).toBe(50);
    });

    it("bewegt eine Shape anhand von dt und Geschwindigkeit", () => {
        const shape = new Shape(100, 100, 20, 20, "blue", 50, -25);
        shape.update(0.5);
        expect(shape.x).toBe(125);
        expect(shape.y).toBe(87.5);
    });

    it("prallt am linken Rand ab und kehrt vx um", () => {
        const shape = new Shape(5, 100, 20, 20, "green", -100, 0);
        shape.update(0.1);
        expect(shape.x).toBe(0);

        shape.update(0.1);
        expect(shape.x).toBe(10);
    });

    it("prallt am rechten und unteren Rand ab", () => {
        const rect = new Rectangle(750, 570, "orange", 200, 200);
        rect.update(1);
        expect(rect.x).toBe(720);
        expect(rect.y).toBe(550);
    });

    it("setzt bei Circle Breite und Hoehe auf 60", () => {
        const circle = new Circle(200, 300, "crimson", 120, -100);
        expect(circle.width).toBe(60);
        expect(circle.height).toBe(60);
    });
});
