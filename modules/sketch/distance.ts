import { P5CanvasInstance } from '@p5-wrapper/react'


const canvasMargin = 60;
const canvasMaxSize = 500;
const circleRadiusRatio = 0.16;

const getCanvasSize = (windowWidth: number): number => {
    return Math.min(canvasMaxSize, windowWidth - canvasMargin);
};

type Point = {
    x: number;
    y: number;
};

type TouchPoint = {
    x: number;
    y: number;
};


const distance = (p5: P5CanvasInstance) => {
    let pointA: Point = { x: 0, y: 0 };
    let pointB: Point = { x: 0, y: 0 };
    let dragging: 'a' | 'b' | null = null;
    let placed: boolean = false;

    const isInsideCanvas = (x: number, y: number): boolean => {
        return x >= 0 && x <= p5.width && y >= 0 && y <= p5.height;
    };

    const clamp = (value: number, min: number, max: number): number => {
        return Math.min(max, Math.max(min, value));
    };

    const getRadius = (): number => {
        return Math.round(p5.width * circleRadiusRatio);
    };

    const placePoints = (): void => {
        const canvasSize: number = p5.width;
        pointA = {
            x: canvasSize * 0.32,
            y: canvasSize * 0.58,
        };
        pointB = {
            x: canvasSize * 0.68,
            y: canvasSize * 0.42,
        };
        dragging = null;
        placed = true;
    };

    const readPointer = (): TouchPoint | null => {
        if (p5.touches.length > 0) {
            const touch = p5.touches[0] as TouchPoint;

            if (isInsideCanvas(touch.x, touch.y)) {
                return {
                    x: touch.x,
                    y: touch.y,
                };
            }

            return null;
        }

        if (isInsideCanvas(p5.mouseX, p5.mouseY)) {
            return {
                x: p5.mouseX,
                y: p5.mouseY,
            };
        }

        return null;
    };

    const pickPoint = (pointer: TouchPoint, grabSize: number): 'a' | 'b' | null => {
        const distA: number = p5.dist(pointer.x, pointer.y, pointA.x, pointA.y);
        const distB: number = p5.dist(pointer.x, pointer.y, pointB.x, pointB.y);
        const grabA: number = Math.max(grabSize, getRadius());

        if (distA > grabA && distB > grabSize) {
            return null;
        }

        if (distB <= grabSize && distB <= distA) {
            return 'b';
        }

        if (distA <= grabA) {
            return 'a';
        }

        return 'b';
    };

    const moveDraggedPoint = (pointer: TouchPoint): void => {
        const margin: number = p5.width * 0.03;
        const next: Point = {
            x: clamp(pointer.x, margin, p5.width - margin),
            y: clamp(pointer.y, margin, p5.height - margin),
        };

        if (dragging === 'a') {
            pointA = next;
        } else if (dragging === 'b') {
            pointB = next;
        }
    };

    p5.setup = (): void => {
        const canvasSize: number = getCanvasSize(p5.windowWidth);
        p5.createCanvas(canvasSize, canvasSize);
        placePoints();
    };

    p5.mousePressed = (): void => {
        const pointer = readPointer();

        if (!pointer) {
            return;
        }

        dragging = pickPoint(pointer, p5.width * 0.06);

        if (dragging) {
            moveDraggedPoint(pointer);
        }
    };

    p5.mouseDragged = (): void => {
        const pointer = readPointer();

        if (!dragging || !pointer) {
            return;
        }

        moveDraggedPoint(pointer);
    };

    p5.mouseReleased = (): void => {
        dragging = null;
    };

    p5.touchStarted = (): boolean => {
        p5.mousePressed();

        if (p5.touches.length === 0) {
            return true;
        }

        const touch = p5.touches[0] as TouchPoint;
        return !isInsideCanvas(touch.x, touch.y);
    };

    p5.touchMoved = (): boolean => {
        if (dragging) {
            p5.mouseDragged();
        }

        if (p5.touches.length === 0) {
            return true;
        }

        const touch = p5.touches[0] as TouchPoint;
        return !isInsideCanvas(touch.x, touch.y);
    };

    p5.touchEnded = (): boolean => {
        dragging = null;
        return true;
    };

    p5.draw = (): void => {
        const canvasSize: number = p5.width;
        const canvasHalfSize: number = canvasSize * 0.5;
        const pointRatio: number = 0.03;
        const pointSize: number = canvasSize * pointRatio;
        const radius: number = getRadius();
        const cornerX: number = pointB.x;
        const cornerY: number = pointA.y;
        const dx: number = pointB.x - pointA.x;
        const dy: number = pointA.y - pointB.y;
        const dist: number = p5.sqrt((dx * dx) + (dy * dy));
        const hit: boolean = dist <= radius;

        if (!placed) {
            placePoints();
        }

        p5.fill('#000');
        p5.stroke('#000');
        p5.strokeWeight(1);
        p5.background('#eee');

        p5.stroke('#666');
        p5.line(0, canvasHalfSize, canvasSize, canvasHalfSize);
        p5.line(canvasHalfSize, 0, canvasHalfSize, canvasSize);

        p5.stroke('#bbb');
        p5.strokeWeight(1);
        p5.line(pointA.x, pointA.y, cornerX, cornerY);
        p5.line(cornerX, cornerY, pointB.x, pointB.y);

        p5.stroke('#999');
        p5.strokeWeight(3);
        p5.line(pointA.x, pointA.y, pointB.x, pointB.y);

        if (hit) {
            p5.fill(166, 55, 68, 50);
        } else {
            p5.noFill();
        }
        p5.stroke('#A63744');
        p5.strokeWeight(2);
        p5.ellipse(pointA.x, pointA.y, radius * 2, radius * 2);

        p5.fill('#A63744');
        p5.noStroke();
        p5.ellipse(pointA.x, pointA.y, pointSize, pointSize);
        p5.fill('#2F5D8C');
        p5.ellipse(pointB.x, pointB.y, pointSize, pointSize);

        p5.textSize(14);
        p5.noStroke();
        p5.fill('#000');
        p5.text('A', pointA.x + 10, pointA.y - 8);
        p5.text('B', pointB.x + 10, pointB.y - 8);
        p5.text('X', canvasSize - 20, canvasHalfSize - 5);
        p5.text('Y', canvasHalfSize + 5, 20);
        p5.text('dx: ' + dx.toFixed(1), 5, 20);
        p5.text('dy: ' + dy.toFixed(1), 5, 40);
        p5.text('dist: ' + dist.toFixed(1), 5, 60);
        p5.text('r: ' + radius, 5, 80);
        p5.text('hit: ' + hit, 5, 100);
    };

    p5.windowResized = () => {
        const canvasSize: number = getCanvasSize(p5.windowWidth);
        p5.resizeCanvas(canvasSize, canvasSize);
        placePoints();
    };
};

export default distance;
