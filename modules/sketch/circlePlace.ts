import { P5CanvasInstance } from '@p5-wrapper/react'


const canvasMargin = 60;
const canvasMaxSize = 500;

const getCanvasSize = (windowWidth: number): number => {
    return Math.min(canvasMaxSize, windowWidth - canvasMargin);
};


const circlePlace = (p5: P5CanvasInstance) => {
    let radius: number = 1;
    let count: number = 6;

    p5.setup = (): void => {
        const canvasSize: number = getCanvasSize(p5.windowWidth);
        p5.createCanvas(canvasSize, canvasSize);
    };

    p5.updateWithProps = (props): void => {
        if (typeof props.radius === 'number') {
            radius = props.radius;
        }
        if (typeof props.count === 'number') {
            count = props.count;
        }
    };

    p5.draw = (): void => {
        const canvasSize: number = p5.width;
        const canvasHalfSize: number = canvasSize * 0.5;
        const maxRadiusRatio: number = 0.8;
        const maxRadiusSize: number = canvasHalfSize * maxRadiusRatio;
        const radiusSize: number = maxRadiusSize * radius;
        const pointRatio: number = 0.03;
        const pointSize: number = canvasSize * pointRatio;
        const points: { x: number; y: number }[] = [];

        for (let index = 0; index < count; index++) {
            const angle: number = (360 / count) * index;
            const radian: number = angle * (p5.PI / 180);
            const cos: number = p5.cos(radian);
            const sin: number = p5.sin(radian);
            points.push({
                x: canvasHalfSize + (cos * radiusSize),
                y: canvasHalfSize - (sin * radiusSize),
            });
        }

        p5.fill('#000');
        p5.stroke('#000');
        p5.strokeWeight(1);
        p5.background('#eee');

        p5.stroke('#ccc');
        p5.noFill();
        p5.ellipse(
            canvasHalfSize,
            canvasHalfSize,
            canvasSize * maxRadiusRatio,
            canvasSize * maxRadiusRatio
        );

        p5.stroke('#666');
        p5.ellipse(
            canvasHalfSize,
            canvasHalfSize,
            radiusSize * 2,
            radiusSize * 2
        );

        p5.stroke('#666');
        p5.line(0, canvasHalfSize, canvasSize, canvasHalfSize);
        p5.line(canvasHalfSize, 0, canvasHalfSize, canvasSize);

        p5.stroke('#bbb');
        p5.strokeWeight(1);
        points.forEach((point) => {
            p5.line(
                canvasHalfSize,
                canvasHalfSize,
                point.x,
                point.y
            );
        });

        if (count > 1) {
            p5.stroke('#999');
            p5.noFill();
            p5.beginShape();
            points.forEach((point) => {
                p5.vertex(point.x, point.y);
            });
            p5.endShape(p5.CLOSE);
        }

        p5.fill('#A63744');
        p5.noStroke();
        p5.ellipse(
            canvasHalfSize,
            canvasHalfSize,
            pointSize,
            pointSize
        );
        points.forEach((point) => {
            p5.ellipse(
                point.x,
                point.y,
                pointSize,
                pointSize
            );
        });

        p5.textSize(14);
        p5.noStroke();
        p5.fill('#000');
        p5.text('X', canvasSize - 20, canvasHalfSize - 5);
        p5.text('Y', canvasHalfSize + 5, 20);
        p5.text('r: ' + radius.toFixed(2), 5, 20);
        p5.text('n: ' + count, 5, 40);
    };

    p5.windowResized = () => {
        const canvasSize: number = getCanvasSize(p5.windowWidth);
        p5.resizeCanvas(canvasSize, canvasSize);
    };
};

export default circlePlace;
