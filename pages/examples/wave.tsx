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
import sketch from '../../modules/sketch/wave';


const headerTitle = Data.header.title;
const example = getExample('/examples/wave');
const pageTitle = examplePageTitle(example);
const pageText = 'sin を高さにして、繰り返しの上下動を作ります。';
const headTitle = pageTitle + ' | ' + headerTitle;

const ReactP5Wrapper = dynamic(() => import('@p5-wrapper/react')
    .then(mod => mod.ReactP5Wrapper as any), {
    ssr: false
}) as unknown as React.NamedExoticComponent<P5WrapperProps>


const WaveCanvas = styled.figure`
    margin-top: 24px;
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

const p5Code = `const y = Math.sin(rad);
ellipse(x, centerY - y * amplitude);`;

const threeCode = `const y = Math.sin(rad);
positions[i * 3 + 1] = y * amplitude;`;

const pixiCode = `const y = Math.sin(rad);
sprite.y = centerY - y * amplitude;`;


function Wave() {
    const [playing, setPlaying] = useState(false);
    const [angle, setAngle] = useState(0);
    const [amplitude, setAmplitude] = useState(0.20);
    const [speed, setSpeed] = useState(60);
    const [waveCount, setWaveCount] = useState(2);
    const speedRef = useRef(speed);
    speedRef.current = speed;

    useEffect(() => {
        if (!playing) {
            return;
        }

        let frame = 0;
        let last = performance.now();

        const tick = (now: number) => {
            const delta = (now - last) / 1000;
            last = now;
            setAngle((current) => (current + (delta * speedRef.current)) % 360);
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
                    <label htmlFor="amplitude">振幅: { amplitude.toFixed(2) }</label>
                    <input
                        id="amplitude"
                        type="range"
                        min="0.10"
                        max="0.30"
                        step="0.01"
                        value={ amplitude }
                        onChange={ (event) => setAmplitude(Number(event.target.value)) }
                    />
                </p>
                <p>
                    <label htmlFor="speed">速さ: { speed }</label>
                    <input
                        id="speed"
                        type="range"
                        min="30"
                        max="120"
                        step="1"
                        value={ speed }
                        onChange={ (event) => setSpeed(Number(event.target.value)) }
                    />
                </p>
                <p>
                    <label htmlFor="wave-count">波の細かさ: { waveCount.toFixed(1) }</label>
                    <input
                        id="wave-count"
                        type="range"
                        min="1"
                        max="6"
                        step="0.1"
                        value={ waveCount }
                        onChange={ (event) => setWaveCount(Number(event.target.value)) }
                    />
                </p>
            </Controls>
            <WaveCanvas>
                <ReactP5Wrapper
                    sketch={ sketch }
                    angle={ angle }
                    amplitude={ amplitude }
                    waveCount={ waveCount }
                />
            </WaveCanvas>
            <ul>
                <li>点の高さが sin です。</li>
                <li>画面では、単位円と同じく sin が正のとき上へ動きます。</li>
                <li>左上の θ と sin は、左端の点の値です。</li>
                <li>波の細かさは、横幅に入る波の回数です。</li>
                <li>細かさを変えても、左上の θ と sin は変わりません。</li>
                <li>同じ θ の単位円上の点と、左端の点は、同じ高さです。</li>
                <li>cos にすると、同じ波が 90 度ずれます。</li>
            </ul>
            <p>向きの違いは <Link href="/examples#zahyo">座標の向き</Link> を見てください。</p>
            <Sample>
                <h2>p5.js では</h2>
                <p>sin を高さにして、ellipse の Y に渡します。p5.js は下が +Y なので、描くときだけ Y を反転します。</p>
                <Code>
                    <code>{ p5Code }</code>
                </Code>
                <ul>
                    <li>rad は、その点の角度をラジアンにしたものです。</li>
                    <li>Math.sin(rad) が、その点の高さの元です。</li>
                    <li>amplitude は振幅で、波の高さです。</li>
                </ul>
            </Sample>
            <LibraryNotes
                three={{
                    text: '同じ sin を頂点の y に渡します。Three.js は上が +Y なので、Y は反転しません。サイン曲線の管は Test_026 を見てください。',
                    code: threeCode,
                    target: '頂点の y',
                    links: [
                        {
                            href: 'https://next-three-js-test.vercel.app/test/026',
                            label: 'Test_026',
                        },
                    ],
                }}
                pixi={{
                    text: '同じ sin を sprite の y に渡します。PixiJS は下が +Y なので、p5.js と同じく Y を反転します。',
                    code: pixiCode,
                    target: 'sprite の y',
                }}
            />
            <WorkExamples
                game="上下する床、脈打つ当たり判定"
                animation="揺れ、上下動、繰り返し"
                generativeArt="波、揺れ、繰り返しの模様"
            />
            <ConceptRefs examplePath="/examples/wave" />
            <ExampleNav examplePath="/examples/wave" />
            <Profile />
        </main>
        <Footer />
        </>
    );
}

export default Wave;
