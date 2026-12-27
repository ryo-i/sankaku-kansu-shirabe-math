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
import sketch from '../../modules/sketch/circlePlace';


const headerTitle = Data.header.title;
const example = getExample('/examples/circle');
const pageTitle = examplePageTitle(example);
const pageText = '半径を変え、円周上に点を等間隔で置きます。';
const headTitle = pageTitle + ' | ' + headerTitle;

const ReactP5Wrapper = dynamic(() => import('@p5-wrapper/react')
    .then(mod => mod.ReactP5Wrapper as any), {
    ssr: false
}) as unknown as React.NamedExoticComponent<P5WrapperProps>


const CircleCanvas = styled.figure`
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

const p5Code = `for (let i = 0; i < count; i++) {
  const rad = Math.PI * 2 * i / count;
  const x = Math.cos(rad);
  const y = Math.sin(rad);
  ellipse(centerX + x * radius, centerY - y * radius);
}`;

const threeCode = `for (let i = 0; i < count; i++) {
  const rad = Math.PI * 2 * i / count;
  const x = Math.cos(rad);
  const y = Math.sin(rad);
  meshes[i].position.x = x * radius;
  meshes[i].position.y = y * radius;
}`;

const pixiCode = `for (let i = 0; i < count; i++) {
  const rad = Math.PI * 2 * i / count;
  const x = Math.cos(rad);
  const y = Math.sin(rad);
  sprites[i].x = centerX + x * radius;
  sprites[i].y = centerY - y * radius;
}`;


function Circle() {
    const [radius, setRadius] = useState(1);
    const [count, setCount] = useState(6);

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
                    <label htmlFor="radius">半径: { radius.toFixed(2) }</label>
                    <input
                        id="radius"
                        type="range"
                        min="0.2"
                        max="1"
                        step="0.05"
                        value={ radius }
                        onChange={ (event) => setRadius(Number(event.target.value)) }
                    />
                </p>
                <p>
                    <label htmlFor="count">点の数: { count }</label>
                    <input
                        id="count"
                        type="range"
                        min="1"
                        max="12"
                        step="1"
                        value={ count }
                        onChange={ (event) => setCount(Number(event.target.value)) }
                    />
                </p>
            </Controls>
            <CircleCanvas>
                <ReactP5Wrapper
                    sketch={ sketch }
                    radius={ radius }
                    count={ count }
                />
            </CircleCanvas>
            <p>位置は x = r cos θ、y = r sin θ です。点を n 個置くときは、θ を 360 / n ずつ進めます。画面では、単位円と同じく sin を上向きに描きます。向きの違いは <Link href="/examples#zahyo">座標の向き</Link> を見てください。</p>
            <Sample>
                <h2>p5.js では</h2>
                <p>点ごとに角度を進め、同じ式で位置を出して ellipse に渡します。p5.js は下が +Y なので、描くときだけ Y を反転します。</p>
                <Code>
                    <code>{ p5Code }</code>
                </Code>
            </Sample>
            <LibraryNotes
                three={{
                    text: '同じ座標を、複数の Mesh の position に渡します。Three.js は上が +Y なので、Y は反転しません。円の Mesh そのものは Test_009 を見てください。',
                    code: threeCode,
                    target: '複数 Mesh の position',
                    links: [
                        {
                            href: 'https://next-three-js-test.vercel.app/test/009',
                            label: 'Test_009',
                        },
                    ],
                }}
                pixi={{
                    text: '同じ座標を、複数の sprite の x / y に渡します。PixiJS は下が +Y なので、p5.js と同じく Y を反転します。',
                    code: pixiCode,
                    target: '複数 sprite の x / y',
                }}
            />
            <WorkExamples
                game="敵やアイテムを円形に置く"
                animation="円周に沿って要素を動かす"
                generativeArt="放射状、多角形、格子の頂点を置く"
            />
            <ConceptRefs examplePath="/examples/circle" />
            <ExampleNav examplePath="/examples/circle" />
            <Profile />
        </main>
        <Footer />
        </>
    );
}

export default Circle;
