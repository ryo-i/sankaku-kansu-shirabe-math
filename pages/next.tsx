import Head from 'next/head';
import Link from 'next/link';
import styled from 'styled-components';
import Header from '../components/Header';
import Profile from '../components/Profile';
import Footer from '../components/Footer';
import Data from '../data/data.json';


const headerTitle = Data.header.title;
const pageTitle = '今後の展開例';
const pageText = '応用ページのあとに検討する学習と、サイトの作業です。ここに書いた学習そのものは、まだこのサイトでは作っていません。';
const headTitle = pageTitle + ' | ' + headerTitle;

const continuationItems = [
    '図形そのものを回す。点を円周に置く操作とは別に、sprite や Mesh を傾ける。回転行列、またはライブラリの rotation',
    '角度の補間。atan2 で出した向きへ、いまの角度を滑らかに近づける',
    'ベクトルのなす角。正面にいるか、視野に入るか、ライトの当たり方。内積と acos',
    '向いて撃つ。応用 4 で相手の方を向き、応用 3 でその向きへ球を進める',
    '鼻先の座標。角度と距離から鼻先を求め、中心ではなく鼻先から弾を出す',
    '自分から見た位置。自分が回っても敵の座標は変わらず、変わるのは前後左右',
    '反射。壁で跳ねる向き。入射角の折り返し',
    'リサージュ。sin を x と y の両方に使い、位相差で図形を変える',
    '螺旋。半径を角度とともに増やし、渦や巻きの配置にする',
    '球面の逆引き。表面をタップした位置から、手前側の緯度と経度を求める。緯度は asin(y)、経度は atan2(z, x)。球面の1点の延長',
    '3D の向き。水平は atan2、上下はもう一つの角度に分ける。球面の1点の延長',
    'タンジェント。坂や線の傾き、カメラの画角。tan(fov / 2)。位置計算の本体ではなく、傾きが出てきたときに学ぶ',
    '加算定理を、角度の合成として見せるページ',
    'シェーダーの水面や炎。式は波と同じで、書く場所が頂点やピクセルに移る',
];

const nextThemeItems = [
    'ノイズ。ジェネラティブアートでは、規則的な sin より Perlin / simplex が多い。三角関数の応用の次に学ぶ',
    'Tone.js の sine 波と、画面上の波を並べるページ',
    '双曲線関数の用途',
    'イージング。斜め移動の速さを、時間で変える',
];

const keywordItems = [
    'ベクトル: 位置、速度、向き、正規化',
    '内積、外積: なす角、表裏、左右判定',
    '補間、イージング: lerp、滑らかな移動',
    '行列: 移動、回転、拡大、カメラ',
    '座標系: ローカル、ワールド、スクリーン',
    '乱数: ばらつき、出現位置',
    'ノイズ: Perlin、simplex、fbm',
    '物理の入口: 速度、加速度、重力、跳ね返り',
    '曲線: ベジェ、スプライン',
    '色: HSB、補間、グラデーション',
];

const siteItems = [
    '応用ページの動きそのものを、Three.js や PixiJS で描き直す比較ページ',
    'Home の角度と、θ を持つ応用ページの角度を揃える',
    'p5.js 2 系、@p5-wrapper/react 5 系、React 19 への更新',
];

const Breadcrumb = styled.p`
    margin: 0 0 24px;
`;


function Next() {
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
                <Link href="/examples">Examples</Link>
                {' > '}
                { pageTitle }
            </Breadcrumb>
            <h1>{ pageTitle }</h1>
            <p>{ pageText }</p>
            <section>
                <h2 id="tsuzuki">三角関数の続き</h2>
                <p>応用 1 から 7 のあとに、同じサイトで見せる学習です。下のキーワード一覧とは役割が違います。こちらは三角関数から地続きの操作です。</p>
                <ul>
                    {continuationItems.map((item) => (
                        <li key={ item }>{ item }</li>
                    ))}
                </ul>
            </section>
            <section>
                <h2 id="tsugi">三角関数の次に学ぶテーマ</h2>
                <p>応用のあとに、ページ候補として学ぶ隣の題材です。</p>
                <ul>
                    {nextThemeItems.map((item) => (
                        <li key={ item }>{ item }</li>
                    ))}
                </ul>
            </section>
            <section>
                <h2 id="keyword">その他の数学キーワード</h2>
                <p>応用 1 から 7 のあとに名前だけ追います。このサイトでは解説ページにしません。上の「三角関数の続き」と名前が重なる項目は、ここでは用語の索引として置きます。</p>
                <ul>
                    {keywordItems.map((item) => (
                        <li key={ item }>{ item }</li>
                    ))}
                </ul>
            </section>
            <section>
                <h2 id="site">今後の作業予定</h2>
                <p>学習項目ではなく、サイトの作業です。</p>
                <ul>
                    {siteItems.map((item) => (
                        <li key={ item }>{ item }</li>
                    ))}
                </ul>
            </section>
            <Profile />
        </main>
        <Footer />
        </>
    );
}

export default Next;
