import { P5CanvasInstance } from '@p5-wrapper/react'


const canvasMargin = 60;
const canvasMaxSize = 500;
const labelTop = 152;
const viewPad = 20;
const radiusRatio = 0.32;
const curveStep = 4;

const getCanvasSize = (windowWidth: number): number => {
    return Math.min(canvasMaxSize, windowWidth - canvasMargin);
};

const getRadiusSize = (canvasSize: number): number => {
    const fitRadius: number = ((canvasSize - labelTop - viewPad) * 0.5) - 8;

    return Math.min(canvasSize * radiusRatio, fitRadius);
};

type SpherePoint = {
    x: number;
    y: number;
    z: number;
};

type ProjectedPoint = {
    x: number;
    y: number;
    depth: number;
};


const sphere = (p5: P5CanvasInstance) => {
    let latitude: number = 30;
    let longitude: number = 40;
    let tilt: number = 30;
    let yaw: number = 30;

    p5.setup = (): void => {
        const canvasSize: number = getCanvasSize(p5.windowWidth);
        p5.createCanvas(canvasSize, canvasSize);
    };

    p5.updateWithProps = (props): void => {
        if (typeof props.latitude === 'number') {
            latitude = props.latitude;
        }
        if (typeof props.longitude === 'number') {
            longitude = props.longitude;
        }
        if (typeof props.tilt === 'number') {
            tilt = props.tilt;
        }
        if (typeof props.yaw === 'number') {
            yaw = props.yaw;
        }
    };

    const toPoint = (latDeg: number, lonDeg: number): SpherePoint => {
        const latRad: number = latDeg * (p5.PI / 180);
        const lonRad: number = lonDeg * (p5.PI / 180);
        const cosLat: number = p5.cos(latRad);

        return {
            x: cosLat * p5.cos(lonRad),
            y: p5.sin(latRad),
            z: cosLat * p5.sin(lonRad),
        };
    };

    const formatCoord = (value: number): string => {
        const rounded: number = Math.abs(value) < 0.00005 ? 0 : value;

        return rounded.toFixed(4);
    };

    p5.draw = (): void => {
        const canvasSize: number = p5.width;
        const canvasHalfSize: number = canvasSize * 0.5;
        const radiusSize: number = getRadiusSize(canvasSize);
        const pointRatio: number = 0.03;
        const pointSize: number = canvasSize * pointRatio;
        const tiltRad: number = tilt * (p5.PI / 180);
        const yawRad: number = yaw * (p5.PI / 180);
        const cosTilt: number = p5.cos(tiltRad);
        const sinTilt: number = p5.sin(tiltRad);
        const cosYaw: number = p5.cos(yawRad);
        const sinYaw: number = p5.sin(yawRad);
        const centerX: number = canvasHalfSize;
        const centerY: number = canvasHalfSize + 16;
        const point: SpherePoint = toPoint(latitude, longitude);

        const project = (spherePoint: SpherePoint): ProjectedPoint => {
            const yawX: number = (spherePoint.x * cosYaw) - (spherePoint.z * sinYaw);
            const yawZ: number = (spherePoint.x * sinYaw) + (spherePoint.z * cosYaw);
            const screenY: number = (spherePoint.y * cosTilt) - (yawZ * sinTilt);

            return {
                x: centerX + (yawX * radiusSize),
                y: centerY - (screenY * radiusSize),
                depth: (spherePoint.y * sinTilt) + (yawZ * cosTilt),
            };
        };

        const setLineDash = (drawFar: boolean): void => {
            p5.drawingContext.setLineDash(drawFar ? [5, 4] : []);
        };

        const drawCurveSide = (
            points: ProjectedPoint[],
            color: string,
            weight: number,
            drawFar: boolean
        ): void => {
            let drawing: boolean = false;

            p5.noFill();
            p5.stroke(color);
            p5.strokeWeight(weight);
            setLineDash(drawFar);

            for (let index = 1; index < points.length; index += 1) {
                const previous: ProjectedPoint = points[index - 1];
                const current: ProjectedPoint = points[index];
                const midDepth: number = (previous.depth + current.depth) * 0.5;
                const onFarSide: boolean = midDepth < 0;

                if (onFarSide === drawFar) {
                    if (!drawing) {
                        p5.beginShape();
                        p5.vertex(previous.x, previous.y);
                        drawing = true;
                    }
                    p5.vertex(current.x, current.y);
                } else if (drawing) {
                    p5.endShape();
                    drawing = false;
                }
            }

            if (drawing) {
                p5.endShape();
            }

            setLineDash(false);
        };

        const drawLatitude = (
            latDeg: number,
            nearColor: string,
            farColor: string,
            weight: number,
            drawFar: boolean
        ): void => {
            const points: ProjectedPoint[] = [];

            for (let lonDeg = 0; lonDeg <= 360; lonDeg += curveStep) {
                points.push(project(toPoint(latDeg, lonDeg)));
            }

            drawCurveSide(points, drawFar ? farColor : nearColor, weight, drawFar);
        };

        const drawMeridian = (
            lonDeg: number,
            nearColor: string,
            farColor: string,
            weight: number,
            drawFar: boolean
        ): void => {
            const points: ProjectedPoint[] = [];

            for (let latDeg = -90; latDeg <= 90; latDeg += curveStep) {
                points.push(project(toPoint(latDeg, lonDeg)));
            }

            drawCurveSide(points, drawFar ? farColor : nearColor, weight, drawFar);
        };

        const drawGrid = (drawFar: boolean): void => {
            for (let lonDeg = 0; lonDeg < 360; lonDeg += 45) {
                drawMeridian(lonDeg, '#666', '#bbb', 1, drawFar);
            }

            drawLatitude(0, '#444', '#ccc', 1, drawFar);
            drawLatitude(latitude, '#A63744', '#c48a90', 3, drawFar);
            drawMeridian(longitude, '#A63744', '#c48a90', 3, drawFar);
        };

        const drawAxis = (
            axisPoint: SpherePoint,
            label: string,
            labelOffsetX: number
        ): void => {
            const end: ProjectedPoint = project(axisPoint);
            const length: number = p5.dist(centerX, centerY, end.x, end.y);

            if (length < 8) {
                return;
            }

            p5.stroke('#666');
            p5.strokeWeight(1);
            p5.line(centerX, centerY, end.x, end.y);

            p5.noStroke();
            p5.fill('#000');
            p5.textSize(14);
            p5.text(label, end.x + labelOffsetX, end.y - 4);
        };

        const projected: ProjectedPoint = project(point);
        const onFarSide: boolean = projected.depth < 0;

        p5.fill('#000');
        p5.stroke('#000');
        p5.strokeWeight(1);
        p5.background('#eee');

        p5.stroke('#666');
        p5.strokeWeight(1);
        p5.noFill();
        p5.ellipse(centerX, centerY, radiusSize * 2, radiusSize * 2);

        drawAxis({ x: 1, y: 0, z: 0 }, 'X', 6);
        drawAxis({ x: 0, y: 1, z: 0 }, 'Y', -16);
        drawAxis({ x: 0, y: 0, z: 1 }, 'Z', 6);

        drawGrid(true);
        drawGrid(false);

        p5.stroke(onFarSide ? '#c48a90' : '#A63744');
        p5.strokeWeight(1);
        setLineDash(onFarSide);
        p5.line(centerX, centerY, projected.x, projected.y);
        setLineDash(false);

        p5.noStroke();
        p5.fill(onFarSide ? '#c48a90' : '#A63744');
        p5.ellipse(projected.x, projected.y, pointSize, pointSize);

        p5.textSize(14);
        p5.noStroke();
        p5.fill('#000');
        p5.text('lat: ' + latitude.toFixed(0), 5, 20);
        p5.text('lon: ' + longitude.toFixed(0), 5, 40);
        p5.text('x: ' + formatCoord(point.x), 5, 60);
        p5.text('y: ' + formatCoord(point.y), 5, 80);
        p5.text('z: ' + formatCoord(point.z), 5, 100);
        p5.text('tilt: ' + tilt.toFixed(0), 5, 120);
        p5.text('yaw: ' + yaw.toFixed(0), 5, 140);
    };

    p5.windowResized = () => {
        const canvasSize: number = getCanvasSize(p5.windowWidth);
        p5.resizeCanvas(canvasSize, canvasSize);
    };
};

export default sphere;
