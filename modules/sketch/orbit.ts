import { P5CanvasInstance } from '@p5-wrapper/react'


const canvasMargin = 60;
const canvasMaxSize = 500;

const getCanvasSize = (windowWidth: number): number => {
    return Math.min(canvasMaxSize, windowWidth - canvasMargin);
};


const orbit = (p5: P5CanvasInstance) => {
    let angle: number = 0;

    p5.setup = (): void => {
        const canvasSize: number = getCanvasSize(p5.windowWidth);
        p5.createCanvas(canvasSize, canvasSize);
    };

    p5.updateWithProps = (props): void => {
        if (typeof props.angle === 'number') {
            angle = props.angle;
        }
    };

    p5.draw = (): void => {
        const canvasSize: number = p5.width;
        const canvasHalfSize: number = canvasSize * 0.5;
        const radiusRatio: number = 0.8;
        const radiusSize: number = canvasHalfSize * radiusRatio;
        const pointRatio: number = 0.03;
        const pointSize: number = canvasSize * pointRatio;

        const radian: number = angle * (p5.PI / 180);
        const sin: number = p5.sin(radian);
        const cos: number = p5.cos(radian);
        const pointX: number = canvasHalfSize + (cos * radiusSize);
        const pointY: number = canvasHalfSize - (sin * radiusSize);

        p5.fill('#000');
        p5.stroke('#000');
        p5.strokeWeight(1);
        p5.background('#eee');

        p5.stroke('#666');
        p5.noFill();
        p5.ellipse(
            canvasHalfSize,
            canvasHalfSize,
            canvasSize * radiusRatio,
            canvasSize * radiusRatio
        );

        p5.stroke('#666');
        p5.line(0, canvasHalfSize, canvasSize, canvasHalfSize);
        p5.line(canvasHalfSize, 0, canvasHalfSize, canvasSize);

        p5.stroke('#aaa');
        p5.line(
            pointX,
            canvasHalfSize,
            pointX,
            pointY
        );
        p5.line(
            canvasHalfSize,
            pointY,
            pointX,
            pointY
        );

        p5.stroke('#999');
        p5.strokeWeight(3);
        p5.line(
            canvasHalfSize,
            canvasHalfSize,
            pointX,
            pointY
        );

        p5.fill('#A63744');
        p5.noStroke();
        p5.ellipse(
            canvasHalfSize,
            canvasHalfSize,
            pointSize,
            pointSize
        );
        p5.ellipse(
            pointX,
            pointY,
            pointSize,
            pointSize
        );

        p5.textSize(14);
        p5.noStroke();
        p5.fill('#000');
        p5.text('X', canvasSize - 20, canvasHalfSize - 5);
        p5.text('Y', canvasHalfSize + 5, 20);
        p5.text('θ: ' + angle.toFixed(1), 5, 20);
        p5.text('cos: ' + cos.toFixed(4), 5, 40);
        p5.text('sin: ' + sin.toFixed(4), 5, 60);
    };

    p5.windowResized = () => {
        const canvasSize: number = getCanvasSize(p5.windowWidth);
        p5.resizeCanvas(canvasSize, canvasSize);
    };
};

export default orbit;
