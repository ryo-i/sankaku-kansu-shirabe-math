import { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import styled from 'styled-components';
import { P5WrapperProps } from '@p5-wrapper/react';
import Header from '../../components/Header';
import ConceptRefs from '../../components/ConceptRefs';
import ExampleNav from '../../components/ExampleNav';
import LibraryNotes from '../../components/LibraryNotes';
import WorkExamples from '../../components/WorkExamples';
import Profile from '../../components/Profile';
import Footer from '../../components/Footer';
import Data from '../../data/data.json';
import { examplePageTitle, getExample } from '../../data/examples';
import sketch from '../../modules/sketch/orbit';


const headerTitle = Data.header.title;
const example = getExample('/examples/orbit');
const pageTitle = examplePageTitle(example);
const pageText = '止まった角度を、時間で進む回転にします。';
const headTitle = pageTitle + ' | ' + headerTitle;

const ReactP5Wrapper = dynamic(() => import('@p5-wrapper/react')
    .then(mod => mod.ReactP5Wrapper as any), {
    ssr: false
}) as unknown as React.NamedExoticComponent<P5WrapperProps>


const UnitCircle = styled.figure`
    canvas {
        border-radius: 10px;
        margin: 0 auto;
        display: block;
    }
`;

const Controls = styled.div`
    input[type='range'] {
        width: 100%;
        display: block;
    }
`;

const Breadcrumb = styled.p`
    margin: 0 0 24px;
`;

const Sample = styled.section`
    margin: 20px 0 10px;
`;

const Code = styled.pre`
    margin: 0;
    padding: 10px;
    overflow-x: auto;
    background: #eee;
    border-radius: 5px;
    font-size: 12px;
    line-height: 1.5;
`;

const p5Code = `const x = Math.cos(rad);
const y = Math.sin(rad);
ellipse(centerX + x * radius, centerY - y * radius);`;

const threeCode = `const x = Math.cos(rad);
const y = Math.sin(rad);
mesh.position.x = x * radius;
mesh.position.y = y * radius;`;

const pixiCode = `const x = Math.cos(rad);
const y = Math.sin(rad);
sprite.x = centerX + x * radius;
sprite.y = centerY - y * radius;`;


function Orbit() {
    const [playing, setPlaying] = useState(false);
    const [angle, setAngle] = useState(0);
    const [secondsPerLap, setSecondsPerLap] = useState(6);
    const secondsPerLapRef = useRef(secondsPerLap);
    secondsPerLapRef.current = secondsPerLap;

    useEffect(() => {
        if (!playing) {
            return;
        }

        let frame = 0;
        let last = performance.now();

        const tick = (now: number) => {
            const delta = (now - last) / 1000;
            last = now;
            const degreesPerSecond = 360 / secondsPerLapRef.current;
            setAngle((current) => (current + (delta * degreesPerSecond)) % 360);
            frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(frame);
        };
    }, [playing]);

    return (
        <>
        <Head>
            <title>{ headTitle }</title>
            <meta name="description" content={ pageText } />
            <meta property="og:title" content={ headTitle } />
            <meta property="og:description" content={ pageText } />
        </Head>

        <Header />
        <main>
            <Breadcrumb>
                <Link href="/examples">応用事例</Link>
                {' > '}
                { pageTitle }
            </Breadcrumb>
            <h1>{ pageTitle }</h1>
            <p>{ pageText }</p>
            <Controls>
                <p>
                    <button type="button" onClick={ () => setPlaying(true) } disabled={ playing }>再生</button>
                    {' '}
                    <button type="button" onClick={ () => setPlaying(false) } disabled={ !playing }>停止</button>
                </p>
                <p>
                    <label htmlFor="seconds-per-lap">1周にかかる時間: { secondsPerLap }秒</label>
                    <input
                        id="seconds-per-lap"
                        type="range"
                        min="2"
                        max="12"
                        step="1"
                        value={ secondsPerLap }
                        onChange={ (event) => setSecondsPerLap(Number(event.target.value)) }
                    />
                </p>
            </Controls>
            <UnitCircle>
                <ReactP5Wrapper
                    sketch={ sketch }
                    angle={ angle }
                />
            </UnitCircle>
            <p>点の横位置が cos、縦位置が sin です。画面では、単位円と同じく sin を上向きに描きます。向きの違いは <Link href="/examples#zahyo">座標の向き</Link> を見てください。</p>
            <Sample>
                <h2>p5.js では</h2>
                <p>同じ式で位置を出し、ellipse に渡します。p5.js は下が +Y なので、描くときだけ Y を反転します。</p>
                <Code>
                    <code>{ p5Code }</code>
                </Code>
            </Sample>
            <LibraryNotes
                three={{
                    text: '同じ x と y を、Mesh の position に渡します。Three.js は上が +Y なので、Y は反転しません。',
                    code: threeCode,
                    target: 'Mesh の position',
                    links: [
                        {
                            href: 'https://next-three-js-test.vercel.app/test/055',
                            label: 'Test_055',
                        },
                    ],
                }}
                pixi={{
                    text: '同じ x と y を、sprite の x / y に渡します。PixiJS は下が +Y なので、p5.js と同じく Y を反転します。',
                    code: pixiCode,
                    target: 'sprite の x / y',
                }}
            />
            <WorkExamples
                game="回る障害物、周期で動く床"
                animation="ループする回転、円軌道"
                generativeArt="点が円周を回り、軌跡が残る"
            />
            <ConceptRefs examplePath="/examples/orbit" />
            <ExampleNav examplePath="/examples/orbit" />
            <Profile />
        </main>
        <Footer />
        </>
    );
}

export default Orbit;
