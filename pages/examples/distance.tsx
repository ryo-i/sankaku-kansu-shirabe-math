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
import sketch from '../../modules/sketch/distance';


const headerTitle = Data.header.title;
const example = getExample('/examples/distance');
const pageTitle = examplePageTitle(example);
const pageText = '2点の距離で、接触や近さを判定します。';
const headTitle = pageTitle + ' | ' + headerTitle;

const ReactP5Wrapper = dynamic(() => import('@p5-wrapper/react')
    .then(mod => mod.ReactP5Wrapper as any), {
    ssr: false
}) as unknown as React.NamedExoticComponent<P5WrapperProps>


const DistanceCanvas = styled.figure`
    canvas {
        border-radius: 10px;
        margin: 0 auto;
        display: block;
        touch-action: none;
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

const p5Code = `const dx = bx - ax;
const dy = ay - by;
const dist = Math.sqrt(dx * dx + dy * dy);
const hit = dist <= r;
ellipse(ax, ay, r * 2, r * 2);
ellipse(bx, by, size, size);`;

const threeCode = `const dx = bx - ax;
const dy = by - ay;
const dist = Math.sqrt(dx * dx + dy * dy);
const hit = dist <= r;
mesh.position.x = ax;
mesh.position.y = ay;
mesh.scale.set(r, r, 1);
pointMesh.position.x = bx;
pointMesh.position.y = by;`;

const pixiCode = `const dx = bx - ax;
const dy = ay - by;
const dist = Math.sqrt(dx * dx + dy * dy);
const hit = dist <= r;
sprite.x = ax;
sprite.y = ay;
sprite.width = r * 2;
sprite.height = r * 2;
pointSprite.x = bx;
pointSprite.y = by;`;


function Distance() {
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
            <p>円と点をドラッグして動かします。</p>
            <DistanceCanvas>
                <ReactP5Wrapper sketch={ sketch } />
            </DistanceCanvas>
            <ul>
                <li>dx と dy は、点 A から点 B までの横と縦の差です。</li>
                <li>dx は、右ならプラス、左ならマイナスです。</li>
                <li>dy は、上ならプラス、下ならマイナスです。</li>
                <li>三平方の定理では、dx² + dy² が dist² です。</li>
                <li>距離(dist) は、その平方根 √(dx² + dy²) です。</li>
                <li>A は円で、半径が r です。</li>
                <li>dist が r 以下なら、hit が true になり、当たっています。</li>
                <li>画面では、単位円と同じく上が正になるよう dy の符号を合わせます。</li>
            </ul>
            <p>向きの違いは <Link href="/examples#zahyo">座標の向き</Link> を見てください。</p>
            <Sample>
                <h2>p5.js では</h2>
                <p>dx と dy から距離を出し、半径と比べて当たりを判定します。円と点は ellipse で描きます。描くときの Y の向きが違っても、距離は二乗するので判定の式は同じです。</p>
                <Code>
                    <code>{ p5Code }</code>
                </Code>
                <ul>
                    <li>dx と dy は、円の中心 A から点 B までの差です。</li>
                    <li>Math.sqrt は平方根を求める関数です。</li>
                    <li>三平方の定理で出した dx² + dy² から、距離(dist) を求めます。</li>
                    <li>r は円の半径です。</li>
                    <li>dist が r 以下なら hit が true です。</li>
                </ul>
            </Sample>
            <LibraryNotes
                three={{
                    text: '同じ距離計算で当たりを判定します。円と点の位置は Mesh の position に渡します。半径 r は Mesh の scale に渡します。Three.js は上が +Y ですが、距離は二乗するので判定の式は同じです。',
                    code: threeCode,
                    target: 'Mesh の position',
                }}
                pixi={{
                    text: '同じ距離計算で当たりを判定します。円と点の位置は sprite の x / y に渡します。半径 r は sprite の幅と高さに渡します。PixiJS は下が +Y なので、dy の符号は p5.js と同じです。',
                    code: pixiCode,
                    target: 'sprite の x / y',
                }}
            />
            <WorkExamples
                game="接触、射程、近い対象を選ぶ"
                animation="距離に応じて動きを変える"
                generativeArt="点同士の距離で線や大きさを変える"
            />
            <ConceptRefs examplePath="/examples/distance" />
            <ExampleNav examplePath="/examples/distance" />
            <Profile />
        </main>
        <Footer />
        </>
    );
}

export default Distance;
