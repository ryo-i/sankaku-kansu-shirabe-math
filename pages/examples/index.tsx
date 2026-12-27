import Head from 'next/head';
import Link from 'next/link';
import styled from 'styled-components';
import Header from '../../components/Header';
import Profile from '../../components/Profile';
import Footer from '../../components/Footer';
import Data from '../../data/data.json';
import { examples, examplePageTitle } from '../../data/examples';


const headerTitle = Data.header.title;
const pageTitle = '応用事例';
const pageText = '三角比をゲーム、アニメーション、ジェネラティブアートに活用する実例です。';
const headTitle = pageTitle + ' | ' + headerTitle;

const ExampleList = styled.dl`
    dt a {
        font-weight: bold;
    }
`;


function Examples() {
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
            <h1>{ pageTitle }</h1>
            <p>{ pageText }</p>
            <ExampleList>
                {examples.map((example) => (
                    <div key={ example.href }>
                        <dt>
                            <Link href={ example.href }>{ examplePageTitle(example) }</Link>
                        </dt>
                        <dd>{ example.text }</dd>
                    </div>
                ))}
            </ExampleList>
            <section>
                <h2 id="zahyo">座標の向き</h2>
                <p>数学の単位円では、sin が正のとき点は上へ動きます。画面の座標は、ライブラリによって上下が違います。</p>
                <ul>
                    <li>p5.js と PixiJS は、下が +Y です。そのまま描くと、sin が正のとき点が下へ動きます。</li>
                    <li>Three.js は、上が +Y です。数学の単位円と同じ向きです。</li>
                </ul>
                <p>このサイトの応用では、いまの単位円と同じく sin を上向きに描きます。式の値は数学どおりにし、画面に置くときだけ Y を合わせます。p5.js と PixiJS では Y を反転し、Three.js では反転しません。</p>
            </section>
            <section>
                <h2>今後の展開例</h2>
                <p>応用のあとに検討する学習と、サイトの作業は <Link href="/next">今後の展開例</Link> にまとめています。</p>
            </section>
            <Profile />
        </main>
        <Footer />
        </>
    );
}

export default Examples;
