import { P5CanvasInstance } from '@p5-wrapper/react'


const canvasMargin = 60;
const canvasMaxSize = 500;

const getCanvasSize = (windowWidth: number): number => {
    return Math.min(canvasMaxSize, windowWidth - canvasMargin);
};

type TouchPoint = {
    x: number;
    y: number;
};


const look = (p5: P5CanvasInstance) => {
    let targetX: number = 0;
    let targetY: number = 0;
    let radian: number = 0;
    let hasTarget: boolean = false;

    const isInsideCanvas = (x: number, y: number): boolean => {
        return x >= 0 && x <= p5.width && y >= 0 && y <= p5.height;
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

    const updateFacing = (pointX: number, pointY: number): { dx: number; dy: number } => {
        const pointer = readPointer();

        if (pointer) {
            targetX = pointer.x;
            targetY = pointer.y;
            hasTarget = true;
        }

        const dx: number = hasTarget ? targetX - pointX : 1;
        const dy: number = hasTarget ? pointY - targetY : 0;

        if (dx !== 0 || dy !== 0) {
            radian = p5.atan2(dy, dx);
        }

        return { dx, dy };
    };

    p5.setup = (): void => {
        const canvasSize: number = getCanvasSize(p5.windowWidth);
        p5.createCanvas(canvasSize, canvasSize);
    };

    p5.touchMoved = (): boolean => {
        if (p5.touches.length === 0) {
            return true;
        }

        const touch = p5.touches[0] as TouchPoint;
        return !isInsideCanvas(touch.x, touch.y);
    };

    p5.draw = (): void => {
        const canvasSize: number = p5.width;
        const canvasHalfSize: number = canvasSize * 0.5;
        const pointRatio: number = 0.03;
        const pointSize: number = canvasSize * pointRatio;
        const lineScale: number = canvasSize / canvasMaxSize;
        const { dx, dy } = updateFacing(canvasHalfSize, canvasHalfSize);
        const angle: number = radian * 180 / p5.PI;
        const cos: number = p5.cos(radian);
        const sin: number = p5.sin(radian);

        p5.fill('#000');
        p5.stroke('#000');
        p5.strokeWeight(1);
        p5.background('#eee');

        p5.stroke('#666');
        p5.line(0, canvasHalfSize, canvasSize, canvasHalfSize);
        p5.line(canvasHalfSize, 0, canvasHalfSize, canvasSize);

        p5.stroke('#999');
        p5.strokeWeight(3);
        p5.line(
            canvasHalfSize,
            canvasHalfSize,
            canvasHalfSize + (cos * 28 * lineScale),
            canvasHalfSize - (sin * 28 * lineScale)
        );

        if (hasTarget) {
            p5.stroke('#999');
            p5.strokeWeight(1);
            p5.line(canvasHalfSize, canvasHalfSize, targetX, targetY);
            p5.noFill();
            p5.ellipse(targetX, targetY, pointSize * 0.7, pointSize * 0.7);
        }

        p5.fill('#A63744');
        p5.noStroke();
        p5.ellipse(
            canvasHalfSize,
            canvasHalfSize,
            pointSize,
            pointSize
        );

        p5.textSize(14);
        p5.noStroke();
        p5.fill('#000');
        p5.text('X', canvasSize - 20, canvasHalfSize - 5);
        p5.text('Y', canvasHalfSize + 5, 20);
        p5.text('dx: ' + dx.toFixed(1), 5, 20);
        p5.text('dy: ' + dy.toFixed(1), 5, 40);
        p5.text('rad: ' + radian.toFixed(4), 5, 60);
        p5.text('θ: ' + angle.toFixed(1), 5, 80);
    };

    p5.windowResized = () => {
        const canvasSize: number = getCanvasSize(p5.windowWidth);
        p5.resizeCanvas(canvasSize, canvasSize);
        hasTarget = false;
        radian = 0;
    };
};

export default look;
