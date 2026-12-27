import Head from 'next/head';
import Link from 'next/link';
import Header from '../../components/Header';
import Profile from '../../components/Profile';
import Footer from '../../components/Footer';
import Data from '../../data/data.json';


const headerTitle = Data.header.title;
const pageTitle = 'Examples';
const pageText = '三角比をゲーム、アニメーション、ジェネラティブアートに活用する実例です。';
const headTitle = pageTitle + ' | ' + headerTitle;

const examples = [
    {
        title: '時間で回す単位円',
        text: '止まった角度を、時間で進む回転にします。',
        href: '/examples/orbit',
    },
    {
        title: '半径と円周上の配置',
        text: '半径を変え、円周上に点を等間隔で置きます。',
        href: '/examples/circle',
    },
    {
        title: '斜めに進む',
        text: '角度と速さから、斜めの移動を作ります。',
        href: '/examples/move',
    },
    {
        title: 'マウスの方を向く',
        text: '座標から角度を求め、対象の方を向きます。',
        href: '/examples/look',
    },
    {
        title: '波',
        text: 'sin を高さにして、繰り返しの上下動を作ります。',
        href: '/examples/wave',
    },
    {
        title: '距離と当たり判定',
        text: '2点の距離で、接触や近さを判定します。',
        href: '/examples/distance',
    },
    {
        title: '球面の1点',
        text: '緯度と経度から、球面上の位置を決めます。',
        href: '/examples/sphere',
    },
];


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
            <ol>
                {examples.map((example) => (
                    <li key={ example.title }>
                        { example.href ? (
                            <Link href={ example.href }>{ example.title }</Link>
                        ) : (
                            <strong>{ example.title }</strong>
                        ) }
                        {' '}
                        { example.text }
                    </li>
                ))}
            </ol>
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
