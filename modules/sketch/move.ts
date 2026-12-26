import { P5CanvasInstance } from '@p5-wrapper/react'


const canvasMargin = 60;
const canvasMaxSize = 500;

const getCanvasSize = (windowWidth: number): number => {
    return Math.min(canvasMaxSize, windowWidth - canvasMargin);
};


const move = (p5: P5CanvasInstance) => {
    let angle: number = 30;
    let speed: number = 50;
    let posX: number = 0;
    let posY: number = 0;
    let started: boolean = false;
    let ready: boolean = false;
    let playing: boolean = false;
    let halted: boolean = false;
    let resetKey: number = 0;
    let onEdgeStop: (() => void) | null = null;

    const resetToCenter = (): void => {
        posX = p5.width * 0.5;
        posY = p5.height * 0.5;
        started = true;
        halted = false;
        playing = false;
    };

    const stopAtEdge = (canvasSize: number, margin: number): void => {
        let hitEdge = false;

        if (posX < margin) {
            posX = margin;
            hitEdge = true;
        } else if (posX > canvasSize - margin) {
            posX = canvasSize - margin;
            hitEdge = true;
        }

        if (posY < margin) {
            posY = margin;
            hitEdge = true;
        } else if (posY > canvasSize - margin) {
            posY = canvasSize - margin;
            hitEdge = true;
        }

        if (hitEdge) {
            halted = true;
            playing = false;
            if (onEdgeStop) {
                onEdgeStop();
            }
        }
    };

    p5.setup = (): void => {
        const canvasSize: number = getCanvasSize(p5.windowWidth);
        p5.createCanvas(canvasSize, canvasSize);
        resetToCenter();
    };

    p5.updateWithProps = (props): void => {
        if (typeof props.angle === 'number') {
            angle = props.angle;
        }
        if (typeof props.speed === 'number') {
            speed = props.speed;
        }
        if (typeof props.onEdgeStop === 'function') {
            onEdgeStop = props.onEdgeStop as () => void;
        }
        if (typeof props.resetKey === 'number' && props.resetKey !== resetKey) {
            resetKey = props.resetKey;
            resetToCenter();
        }
        if (typeof props.playing === 'boolean') {
            playing = props.playing;
            if (!playing) {
                halted = false;
            }
        }
        ready = true;
    };

    p5.draw = (): void => {
        const canvasSize: number = p5.width;
        const canvasHalfSize: number = canvasSize * 0.5;
        const pointRatio: number = 0.03;
        const pointSize: number = canvasSize * pointRatio;
        const speedScale: number = canvasSize / canvasMaxSize;
        const delta: number = p5.deltaTime / 1000;
        const margin: number = pointSize * 0.5;

        const radian: number = angle * (p5.PI / 180);
        const cos: number = p5.cos(radian);
        const sin: number = p5.sin(radian);
        const vx: number = speed * cos;
        const vy: number = speed * sin;

        if (!started) {
            resetToCenter();
        }

        if (ready && playing && !halted) {
            posX += vx * speedScale * delta;
            posY -= vy * speedScale * delta;
            stopAtEdge(canvasSize, margin);
        }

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
            posX,
            posY,
            posX + (cos * 28 * speedScale),
            posY - (sin * 28 * speedScale)
        );

        p5.fill('#A63744');
        p5.noStroke();
        p5.ellipse(
            canvasHalfSize,
            canvasHalfSize,
            pointSize * 0.6,
            pointSize * 0.6
        );
        p5.ellipse(
            posX,
            posY,
            pointSize,
            pointSize
        );

        p5.textSize(14);
        p5.noStroke();
        p5.fill('#000');
        p5.text('X', canvasSize - 20, canvasHalfSize - 5);
        p5.text('Y', canvasHalfSize + 5, 20);
        p5.text('θ: ' + angle.toFixed(1), 5, 20);
        p5.text('speed: ' + speed.toFixed(0), 5, 40);
        p5.text('vx: ' + vx.toFixed(2), 5, 60);
        p5.text('vy: ' + vy.toFixed(2), 5, 80);
    };

    p5.windowResized = () => {
        const canvasSize: number = getCanvasSize(p5.windowWidth);
        p5.resizeCanvas(canvasSize, canvasSize);
        resetToCenter();
        if (onEdgeStop) {
            onEdgeStop();
        }
    };
};

export default move;
