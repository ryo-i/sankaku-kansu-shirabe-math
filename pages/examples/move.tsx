import { useState } from 'react';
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
import sketch from '../../modules/sketch/move';


const headerTitle = Data.header.title;
const example = getExample('/examples/move');
const pageTitle = examplePageTitle(example);
const pageText = '角度と速さから、斜めの移動を作ります。';
const headTitle = pageTitle + ' | ' + headerTitle;

const ReactP5Wrapper = dynamic(() => import('@p5-wrapper/react')
    .then(mod => mod.ReactP5Wrapper as any), {
    ssr: false
}) as unknown as React.NamedExoticComponent<P5WrapperProps>


const MoveCanvas = styled.figure`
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

const p5Code = `const rad = angle * Math.PI / 180;
const vx = speed * Math.cos(rad);
const vy = speed * Math.sin(rad);
x += vx;
y -= vy;
ellipse(x, y, size, size);`;

const threeCode = `const rad = angle * Math.PI / 180;
const vx = speed * Math.cos(rad);
const vy = speed * Math.sin(rad);
mesh.position.x += vx;
mesh.position.y += vy;`;

const pixiCode = `const rad = angle * Math.PI / 180;
const vx = speed * Math.cos(rad);
const vy = speed * Math.sin(rad);
sprite.x += vx;
sprite.y -= vy;`;


function Move() {
    const [playing, setPlaying] = useState(false);
    const [angle, setAngle] = useState(30);
    const [speed, setSpeed] = useState(50);
    const [resetKey, setResetKey] = useState(0);

    const resetMove = (): void => {
        setPlaying(false);
        setAngle(30);
        setSpeed(50);
        setResetKey((current) => current + 1);
    };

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
                    {' '}
                    <button type="button" onClick={ resetMove }>リセット</button>
                </p>
                <p>
                    <label htmlFor="angle">角度: { angle }度</label>
                    <input
                        id="angle"
                        type="range"
                        min="0"
                        max="360"
                        step="1"
                        value={ angle }
                        onChange={ (event) => setAngle(Number(event.target.value)) }
                    />
                </p>
                <p>
                    <label htmlFor="speed">速さ: { speed }</label>
                    <input
                        id="speed"
                        type="range"
                        min="20"
                        max="120"
                        step="5"
                        value={ speed }
                        onChange={ (event) => setSpeed(Number(event.target.value)) }
                    />
                </p>
            </Controls>
            <MoveCanvas>
                <ReactP5Wrapper
                    sketch={ sketch }
                    angle={ angle }
                    speed={ speed }
                    playing={ playing }
                    resetKey={ resetKey }
                    onEdgeStop={ () => setPlaying(false) }
                />
            </MoveCanvas>
            <p>速さの横成分が vx = 速さ × cos θ、縦成分が vy = 速さ × sin θ です。再生で動き、停止で止まります。画面の端に着いても止まります。画面では、単位円と同じく sin を上向きに描きます。向きの違いは <Link href="/examples#zahyo">座標の向き</Link> を見てください。</p>
            <Sample>
                <h2>p5.js では</h2>
                <p>毎フレーム、vx と vy を位置へ足します。p5.js は下が +Y なので、描くときだけ Y を反転します。</p>
                <Code>
                    <code>{ p5Code }</code>
                </Code>
            </Sample>
            <LibraryNotes
                three={{
                    text: '毎フレーム、同じ vx と vy を Mesh の position へ足します。Three.js は上が +Y なので、Y は反転しません。',
                    code: threeCode,
                    target: 'Mesh の position',
                }}
                pixi={{
                    text: '毎フレーム、同じ vx と vy を sprite の x / y へ足します。PixiJS は下が +Y なので、p5.js と同じく Y を反転します。',
                    code: pixiCode,
                    target: 'sprite の x / y',
                }}
            />
            <WorkExamples
                game="キャラ移動、弾、斜めのショット"
                animation="斜め移動"
                generativeArt="粒子が決まった向きへ流れる"
            />
            <ConceptRefs examplePath="/examples/move" />
            <ExampleNav examplePath="/examples/move" />
            <Profile />
        </main>
        <Footer />
        </>
    );
}

export default Move;
