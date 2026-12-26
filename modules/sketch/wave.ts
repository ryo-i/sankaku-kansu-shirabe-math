import { P5CanvasInstance } from '@p5-wrapper/react'


const canvasMargin = 60;
const canvasMaxSize = 500;
const maxAmplitude = 0.30;
const labelBottom = 52;
const verticalGap = 12;

const getCanvasWidth = (windowWidth: number): number => {
    return Math.min(canvasMaxSize, windowWidth - canvasMargin);
};

const getCanvasHeight = (canvasWidth: number): number => {
    const maxAmplitudeSize: number = canvasWidth * 0.5 * maxAmplitude;

    return Math.ceil((maxAmplitudeSize + labelBottom + verticalGap) * 2);
};


const wave = (p5: P5CanvasInstance) => {
    let angle: number = 0;
    let amplitude: number = 0.20;
    let waveCount: number = 2;

    p5.setup = (): void => {
        const canvasWidth: number = getCanvasWidth(p5.windowWidth);
        p5.createCanvas(canvasWidth, getCanvasHeight(canvasWidth));
    };

    p5.updateWithProps = (props): void => {
        if (typeof props.angle === 'number') {
            angle = props.angle;
        }
        if (typeof props.amplitude === 'number') {
            amplitude = props.amplitude;
        }
        if (typeof props.waveCount === 'number') {
            waveCount = props.waveCount;
        }
    };

    p5.draw = (): void => {
        const canvasWidth: number = p5.width;
        const canvasHeight: number = p5.height;
        const canvasHalfHeight: number = canvasHeight * 0.5;
        const amplitudeSize: number = canvasWidth * 0.5 * amplitude;
        const maxAmplitudeSize: number = canvasWidth * 0.5 * maxAmplitude;
        const pointCount: number = Math.max(24, Math.ceil(waveCount * 12));
        const pointRatio: number = 0.018;
        const pointSize: number = canvasWidth * pointRatio;
        const sideMargin: number = pointSize * 0.5;
        const circleGap: number = pointSize * 3;
        const circleCenterX: number = sideMargin + maxAmplitudeSize;
        const circleCenterY: number = canvasHalfHeight;
        const waveStartX: number = circleCenterX + maxAmplitudeSize + circleGap;
        const waveEndX: number = canvasWidth - sideMargin;
        const plotWidth: number = waveEndX - waveStartX;
        const radian: number = angle * (p5.PI / 180);
        const sin: number = p5.sin(radian);
        const cos: number = p5.cos(radian);
        const circlePointX: number = circleCenterX + (cos * amplitudeSize);
        const circlePointY: number = circleCenterY - (sin * amplitudeSize);

        p5.fill('#000');
        p5.stroke('#000');
        p5.strokeWeight(1);
        p5.background('#eee');

        p5.stroke('#666');
        p5.noFill();
        p5.ellipse(
            circleCenterX,
            circleCenterY,
            amplitudeSize * 2,
            amplitudeSize * 2
        );
        p5.line(circleCenterX - amplitudeSize, circleCenterY, circleCenterX + amplitudeSize, circleCenterY);
        p5.line(circleCenterX, circleCenterY - amplitudeSize, circleCenterX, circleCenterY + amplitudeSize);
        p5.line(0, canvasHalfHeight, canvasWidth, canvasHalfHeight);

        p5.stroke('#999');
        p5.strokeWeight(3);
        p5.line(circleCenterX, circleCenterY, circlePointX, circlePointY);

        p5.stroke('#aaa');
        p5.strokeWeight(1);
        p5.line(circlePointX, circlePointY, waveStartX, circlePointY);

        const getWavePoint = (index: number): { x: number; y: number } => {
            const x: number = waveStartX + ((plotWidth * index) / (pointCount - 1));
            const pointAngle: number = angle + ((360 * waveCount * index) / (pointCount - 1));
            const pointSin: number = p5.sin(pointAngle * (p5.PI / 180));
            const y: number = canvasHalfHeight - (pointSin * amplitudeSize);

            return { x, y };
        };

        p5.noFill();
        p5.stroke('#999');
        p5.strokeWeight(2);
        p5.beginShape();

        const firstPoint = getWavePoint(0);
        p5.curveVertex(firstPoint.x, firstPoint.y);

        for (let i = 0; i < pointCount; i++) {
            const point = getWavePoint(i);
            p5.curveVertex(point.x, point.y);
        }

        const lastPoint = getWavePoint(pointCount - 1);
        p5.curveVertex(lastPoint.x, lastPoint.y);
        p5.endShape();

        p5.noStroke();
        p5.fill('#A63744');
        p5.ellipse(circleCenterX, circleCenterY, pointSize, pointSize);
        p5.ellipse(circlePointX, circlePointY, pointSize, pointSize);

        for (let i = 0; i < pointCount; i++) {
            const point = getWavePoint(i);
            p5.ellipse(point.x, point.y, pointSize, pointSize);
        }

        p5.textSize(14);
        p5.noStroke();
        p5.fill('#000');
        p5.text('θ: ' + angle.toFixed(1), 5, 20);
        p5.text('sin: ' + sin.toFixed(4), 5, 40);
    };

    p5.windowResized = () => {
        const canvasWidth: number = getCanvasWidth(p5.windowWidth);
        p5.resizeCanvas(canvasWidth, getCanvasHeight(canvasWidth));
    };
};

export default wave;
