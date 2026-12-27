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
import sketch from '../../modules/sketch/sphere';


const headerTitle = Data.header.title;
const example = getExample('/examples/sphere');
const pageTitle = examplePageTitle(example);
const pageText = '緯度と経度から、球面上の位置を決めます。';
const headTitle = pageTitle + ' | ' + headerTitle;

const ReactP5Wrapper = dynamic(() => import('@p5-wrapper/react')
    .then(mod => mod.ReactP5Wrapper as any), {
    ssr: false
}) as unknown as React.NamedExoticComponent<P5WrapperProps>


const SphereCanvas = styled.figure`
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

const NoteTitle = styled.p`
    margin: 20px 0 8px;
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

const p5Code = `const latRad = lat * Math.PI / 180;
const lonRad = lon * Math.PI / 180;
const x = Math.cos(latRad) * Math.cos(lonRad);
const y = Math.sin(latRad);
const z = Math.cos(latRad) * Math.sin(lonRad);
// （中略）yaw と tilt で画面の位置に投影する
ellipse(centerX + screenX * radius, centerY - screenY * radius);`;

const threeCode = `const latRad = lat * Math.PI / 180;
const lonRad = lon * Math.PI / 180;
const x = Math.cos(latRad) * Math.cos(lonRad);
const y = Math.sin(latRad);
const z = Math.cos(latRad) * Math.sin(lonRad);
mesh.position.set(x, y, z);`;


function Sphere() {
    const [latitude, setLatitude] = useState(30);
    const [longitude, setLongitude] = useState(40);
    const [tilt, setTilt] = useState(30);
    const [yaw, setYaw] = useState(30);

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
                    <label htmlFor="latitude">緯度: { latitude }</label>
                    <input
                        id="latitude"
                        type="range"
                        min="-90"
                        max="90"
                        step="1"
                        value={ latitude }
                        onChange={ (event) => setLatitude(Number(event.target.value)) }
                    />
                </p>
                <p>
                    <label htmlFor="longitude">経度: { longitude }</label>
                    <input
                        id="longitude"
                        type="range"
                        min="0"
                        max="360"
                        step="1"
                        value={ longitude }
                        onChange={ (event) => setLongitude(Number(event.target.value)) }
                    />
                </p>
                <p>
                    <label htmlFor="tilt">傾き: { tilt }</label>
                    <input
                        id="tilt"
                        type="range"
                        min="-90"
                        max="90"
                        step="1"
                        value={ tilt }
                        onChange={ (event) => setTilt(Number(event.target.value)) }
                    />
                </p>
                <p>
                    <label htmlFor="yaw">横回転: { yaw }</label>
                    <input
                        id="yaw"
                        type="range"
                        min="0"
                        max="360"
                        step="1"
                        value={ yaw }
                        onChange={ (event) => setYaw(Number(event.target.value)) }
                    />
                </p>
            </Controls>
            <SphereCanvas>
                <ReactP5Wrapper
                    sketch={ sketch }
                    latitude={ latitude }
                    longitude={ longitude }
                    tilt={ tilt }
                    yaw={ yaw }
                />
            </SphereCanvas>
            <NoteTitle>【緯度と経度】</NoteTitle>
            <ul>
                <li>緯度(lat)と経度(lon)で、球面上の1点が決まります。</li>
                <li>エンジ色の線は、いまの緯度(lat)と経度(lon)です。</li>
                <li>裏側の線は、薄い点線です。</li>
            </ul>
            <NoteTitle>【位置】</NoteTitle>
            <ul>
                <li>x、y、z は、球面上の同じ1点の位置です。</li>
                <li>傾き(tilt)と横回転(yaw)を変えても、x、y、z は変わりません。</li>
            </ul>
            <NoteTitle>【見え方】</NoteTitle>
            <ul>
                <li>傾き(tilt)を変えると、同じ点を下から、横から、斜めから、上から見られます。</li>
                <li>傾き(tilt) -90 は下から、0 は横から、90 は上からです。</li>
                <li>横回転(yaw)を変えると、同じ点を左右から見られます。</li>
            </ul>
            <NoteTitle>【座標の向き】</NoteTitle>
            <ul>
                <li>画面では、単位円と同じく Y が上が正になるよう描きます。</li>
                <li>傾き(tilt) 90 で上から見ると、Z は下が正になります。</li>
                <li>傾き(tilt) -90 で下から見ると、Z は上が正になります。</li>
            </ul>
            <p>向きの違いは <Link href="/examples#zahyo">座標の向き</Link> を見てください。</p>
            <NoteTitle>【範囲】</NoteTitle>
            <ul>
                <li>2D でも、x / y / z の 3D 座標を描けます。</li>
                <li>影などは、このページの範囲外です。</li>
                <li>p5.js にも WebGL はありますが、このページでは扱いません。</li>
            </ul>
            <Sample>
                <h2>p5.js では</h2>
                <p>緯度(lat)と経度(lon)から x、y、z を出します。描くときは、投影した画面の位置を ellipse に渡します。p5.js は下が +Y なので、描くときだけ Y を反転します。</p>
                <Code>
                    <code>{ p5Code }</code>
                </Code>
                <ul>
                    <li>lat と lon は度数です。</li>
                    <li>Math.sin と Math.cos は、ラジアンを受け取ります。</li>
                    <li>y は sin(lat) で、赤道からの高さです。</li>
                    <li>x と z は、経度(lon)の向きです。</li>
                </ul>
            </Sample>
            <LibraryNotes
                three={{
                    text: '同じ x、y、z を Mesh の position に渡します。Three.js は上が +Y なので、Y は反転しません。球体そのものは Test_022、球面の分割は Test_051 を見てください。',
                    code: threeCode,
                    target: 'Mesh の position',
                    links: [
                        {
                            href: 'https://next-three-js-test.vercel.app/test/022',
                            label: 'Test_022',
                        },
                        {
                            href: 'https://next-three-js-test.vercel.app/test/051',
                            label: 'Test_051',
                        },
                    ],
                }}
                pixi={{
                    text: 'PixiJS は 2D なので、このページでは扱いません。',
                }}
            />
            <WorkExamples
                game="3D 空間の位置、球体の表面"
                animation="立体的な軌道"
                generativeArt="球面上の点、立体的な配置"
            />
            <ConceptRefs examplePath="/examples/sphere" />
            <ExampleNav examplePath="/examples/sphere" />
            <Profile />
        </main>
        <Footer />
        </>
    );
}

export default Sphere;
