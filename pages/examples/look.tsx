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
import sketch from '../../modules/sketch/look';


const headerTitle = Data.header.title;
const example = getExample('/examples/look');
const pageTitle = examplePageTitle(example);
const pageText = '座標から角度を求め、対象の方を向きます。';
const headTitle = pageTitle + ' | ' + headerTitle;

const ReactP5Wrapper = dynamic(() => import('@p5-wrapper/react')
    .then(mod => mod.ReactP5Wrapper as any), {
    ssr: false
}) as unknown as React.NamedExoticComponent<P5WrapperProps>


const LookCanvas = styled.figure`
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

const p5Code = `const dx = mouseX - x;
const dy = y - mouseY;
const rad = Math.atan2(dy, dx);
line(x, y, x + Math.cos(rad) * 28, y - Math.sin(rad) * 28);`;

const threeCode = `const dx = pointer.x - mesh.position.x;
const dy = pointer.y - mesh.position.y;
const rad = Math.atan2(dy, dx);
mesh.rotation.z = rad;`;

const pixiCode = `const dx = pointer.x - sprite.x;
const dy = sprite.y - pointer.y;
const rad = Math.atan2(dy, dx);
sprite.rotation = -rad;`;


function Look() {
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
            <LookCanvas>
                <ReactP5Wrapper sketch={ sketch } />
            </LookCanvas>
            <ul>
                <li>dx と dy は、点からマウスまたはタッチ位置までの差です。</li>
                <li>dx は、右ならプラス、左ならマイナスです。</li>
                <li>dy は、上ならプラス、下ならマイナスです。</li>
                <li>角度は atan2(dy, dx) で求めます。結果はラジアンです。</li>
                <li>度数は rad × 180 / π で求めます。</li>
                <li>画面では、単位円と同じく上が正になるよう dy の符号を合わせます。</li>
            </ul>
            <p>向きの違いは <Link href="/examples#zahyo">座標の向き</Link> を見てください。</p>
            <Sample>
                <h2>p5.js では</h2>
                <p>dx と dy から atan2 でラジアンを求め、cos と sin で向きの線を描きます。p5.js は下が +Y なので、描くときだけ Y を反転します。</p>
                <Code>
                    <code>{ p5Code }</code>
                </Code>
            </Sample>
            <LibraryNotes
                three={{
                    text: '同じ rad を Mesh の rotation.z に渡します。Three.js は上が +Y なので、dy は反転しません。回す軸は Z にします。',
                    code: threeCode,
                    afterCode: 'Mesh 自身を回せるので、鼻先の座標は求めません。',
                    target: 'Mesh の rotation.z',
                }}
                pixi={{
                    text: '同じ rad を sprite の rotation に渡します。PixiJS は下が +Y で、正の回転が時計回りなので、p5.js と同じく rad の符号を逆にします。',
                    code: pixiCode,
                    afterCode: 'sprite 自身を回せるので、鼻先の座標は求めません。',
                    target: 'sprite の rotation',
                }}
            />
            <WorkExamples
                game="砲台、敵の視線、カーソル追従"
                animation="対象へ向きを変える"
                generativeArt="図形が触った位置を向く"
            />
            <ConceptRefs examplePath="/examples/look" />
            <ExampleNav examplePath="/examples/look" />
            <Profile />
        </main>
        <Footer />
        </>
    );
}

export default Look;
