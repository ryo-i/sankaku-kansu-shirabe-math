import { P5CanvasInstance } from '@p5-wrapper/react'


export let p2rText: string = 'p5.jsからReactへ';
export let countClicks: number = 0;


const unitCircle = (p5: P5CanvasInstance): void => {
    let countTimes: number = 0;
    let r2pText: string = '';

    p5.setup = (): void => {
        const windowWidth: number = p5.windowWidth;
        // console.log('windowWidth', windowWidth);

        if (windowWidth < 600) {
            p5.createCanvas(windowWidth -60, windowWidth -60);
        } else {
            p5.createCanvas(600, 600);
        }
    };

    p5.updateWithProps = (props): void => {
        if (typeof props.r2pText === 'string') {
            r2pText = props.r2pText;
        }

        if (typeof props.countTimes === 'number') {
            countTimes = props.countTimes;
        }
    };

    p5.mouseClicked = (): void => {
        countClicks++;
    }

    p5.draw = () => {
        p5.background(220);
        p5.ellipse(50, 50, 80, 80);
        p5.textSize(32);
        p5.text(r2pText, 10, 30);
        p5.text(countTimes + '秒経過', 10, 70);
    };

    p5.windowResized = () => {
        const windowWidth: number = p5.windowWidth;
        // console.log('windowWidth', windowWidth);

        if (windowWidth < 600) {
            p5.resizeCanvas(windowWidth -60, windowWidth -60);
        }
    };
};

export default unitCircle;