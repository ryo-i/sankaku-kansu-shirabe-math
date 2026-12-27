import Head from 'next/head';
import Link from 'next/link';
import styled from 'styled-components';
import Header from '../components/Header';
import Profile from '../components/Profile';
import Footer from '../components/Footer';
import Data from '../data/data.json';
import { examplePageTitle, getExampleByNumber } from '../data/examples';


const headerTitle = Data.header.title;
const pageTitle = '今後の展開例';
const pageText = '応用ページのあとに検討する学習と、サイトの作業です。ここに書いた学習そのものは、まだこのサイトでは作っていません。';
const headTitle = pageTitle + ' | ' + headerTitle;

type ContinuationItem = {
    title: string;
    text: string;
    examples: number[];
};

const continuationItems: ContinuationItem[] = [
    {
        title: 'リサージュ',
        text: 'sin を x と y の両方に使い、位相差で図形を変える',
        examples: [1, 5],
    },
    {
        title: 'sine 波を音として鳴らす',
        text: '応用 5 と同じ sin を、音として鳴らす。画面上の波と並べ、高さの波と聞こえる波が同じ式だと見る',
        examples: [5],
    },
    {
        title: '音に合わせて画面を動かす',
        text: 'sin を点の高さや大きさに渡す。音の sine 波を画面に反映する',
        examples: [5],
    },
    {
        title: '螺旋',
        text: '半径を角度とともに増やし、渦や巻きの配置にする',
        examples: [1, 2],
    },
    {
        title: '向いて撃つ',
        text: '相手の方を向き、その向きへ球を進める',
        examples: [3, 4],
    },
    {
        title: '鼻先の座標',
        text: '向きと距離から鼻先を求め、中心ではなく鼻先から弾を出す',
        examples: [3, 4, 6],
    },
    {
        title: 'タンジェント',
        text: '坂や線の傾き、カメラの画角。tan(fov / 2)。斜め移動の傾きとしても読める。位置計算の本体ではなく、傾きが出てきたときに学ぶ',
        examples: [3],
    },
    {
        title: '加算定理',
        text: '角度の合成として見せる。回転や向きの角度を足し合わせる',
        examples: [1, 4],
    },
    {
        title: '反射',
        text: '壁で跳ねる向き。入射角の折り返し',
        examples: [3],
    },
    {
        title: '3D の向き',
        text: '水平は atan2、上下はもう一つの角度に分ける',
        examples: [4, 7],
    },
    {
        title: '球面の逆引き',
        text: '表面をタップした位置から、手前側の緯度と経度を求める。緯度は asin(y)、経度は atan2(z, x)',
        examples: [7],
    },
    {
        title: 'シェーダーの水面や炎',
        text: '式は波と同じで、書く場所が頂点やピクセルに移る',
        examples: [5],
    },
];

const nextThemeItems: ContinuationItem[] = [
    {
        title: 'イージング',
        text: '数学は補間。時間 0 から 1 を、2次や3次の式、sine、ベジェで位置に変える。応用 3 の斜め移動の速さを、時間で変える',
        examples: [3],
    },
    {
        title: '角度の補間',
        text: '本体は補間。目標の向きは、応用 4 の atan2 で出す。いまの角度を滑らかに近づける',
        examples: [4],
    },
    {
        title: '図形そのものを回す',
        text: '本体は回転。点を円周に置く操作や、対象の方を向く操作とは別に、sprite や Mesh を傾ける。角度は応用 4 の向きや三角比から取り、回転行列またはライブラリの rotation に渡す',
        examples: [2, 4],
    },
    {
        title: 'ベクトルのなす角',
        text: '本体は内積。正面にいるか、視野に入るか、ライトの当たり方。角度は acos で出す。応用 4 の向きの延長',
        examples: [4],
    },
    {
        title: '自分から見た位置',
        text: '本体は座標系。自分が回っても敵の座標は変わらず、変わるのは前後左右。向きの回転には応用 3 と応用 4 の sin / cos を使う',
        examples: [3, 4],
    },
    {
        title: 'ノイズ',
        text: '乱数そのものではなく、近い位置では近い値になる擬似乱数。格子の乱数を補間する。ジェネラティブアートでは、応用 5 のような規則的な sin より Perlin / simplex が多い',
        examples: [5],
    },
    {
        title: '双曲線関数',
        text: '円の sin / cos とは別の関数。よく使うのは、垂れる鎖やロープの曲線、tanh で値を -1 から 1 へ収めること、双曲幾何の配置',
        examples: [],
    },
];

const keywordItems = [
    {
        title: '乱数',
        text: 'ばらつき、出現位置',
    },
    {
        title: '色',
        text: 'HSB、補間、グラデーション',
    },
    {
        title: 'ベクトル',
        text: '位置、速度、向き、正規化',
    },
    {
        title: '補間、イージング',
        text: 'lerp、滑らかな移動',
    },
    {
        title: '確率、統計',
        text: 'ドロップ率、抽選、バランスの検証',
    },
    {
        title: '内積、外積',
        text: 'なす角、表裏、左右判定',
    },
    {
        title: '座標系',
        text: 'ローカル、ワールド、スクリーン',
    },
    {
        title: '指数、対数、数列',
        text: '経験値テーブル、音量、ダメージ曲線',
    },
    {
        title: '曲線',
        text: 'ベジェ、スプライン',
    },
    {
        title: '物理の入口',
        text: '速度、加速度、重力、跳ね返り',
    },
    {
        title: 'ノイズ',
        text: 'Perlin、simplex、fbm',
    },
    {
        title: '微分積分',
        text: '変化の割合、放物線、ジャンプ',
    },
    {
        title: 'フーリエ、FFT',
        text: '複雑な波形を sine 波に分ける、周波数',
    },
    {
        title: '行列',
        text: '移動、回転、拡大、カメラ、アフィン変換',
    },
    {
        title: 'クォータニオン',
        text: '3D の回転、補間（Slerp）',
    },
];

const siteItems = [
    '応用ページの動きそのものを、Three.js や PixiJS で描き直す比較ページ',
    'Home の角度と、θ を持つ応用ページの角度を揃える',
    'p5.js 2 系、@p5-wrapper/react 5 系、React 19 への更新',
];

const Breadcrumb = styled.p`
    margin: 0 0 24px;
`;

const ItemList = styled.dl`
    margin: 0;
    dt {
        margin: 20px 0 4px;
        font-weight: bold;
    }
    dd {
        margin: 0 0 4px;
    }
    .related {
        font-size: 14px;
    }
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
                <Link href="/examples">応用事例</Link>
                {' > '}
                { pageTitle }
            </Breadcrumb>
            <h1>{ pageTitle }</h1>
            <p>{ pageText }</p>
            <section>
                <h2 id="tsuzuki">三角関数の続き</h2>
                <p>応用 1 から 7 のあとに、三角関数だけで広げられる操作です。</p>
                <ItemList>
                    {continuationItems.map((item) => (
                        <div key={ item.title }>
                            <dt>{ item.title }</dt>
                            <dd>{ item.text }</dd>
                            <dd className="related">
                                関連する応用:
                                {' '}
                                {item.examples.map((exampleNumber, index) => {
                                    const example = getExampleByNumber(exampleNumber);

                                    return (
                                    <span key={ exampleNumber }>
                                        { index > 0 ? '、' : null }
                                        <Link href={ example.href }>{ examplePageTitle(example) }</Link>
                                    </span>
                                    );
                                })}
                            </dd>
                        </div>
                    ))}
                </ItemList>
            </section>
            <section>
                <h2 id="tsugi">三角関数の次に学ぶテーマ</h2>
                <p>三角関数と、それに近い数学を組み合わせた内容です。</p>
                <ItemList>
                    {nextThemeItems.map((item) => (
                        <div key={ item.title }>
                            <dt>{ item.title }</dt>
                            <dd>{ item.text }</dd>
                            {item.examples.length > 0 ? (
                                <dd className="related">
                                    関連する応用:
                                    {' '}
                                    {item.examples.map((exampleNumber, index) => {
                                        const example = getExampleByNumber(exampleNumber);

                                        return (
                                        <span key={ exampleNumber }>
                                            { index > 0 ? '、' : null }
                                            <Link href={ example.href }>{ examplePageTitle(example) }</Link>
                                        </span>
                                        );
                                    })}
                                </dd>
                            ) : null}
                        </div>
                    ))}
                </ItemList>
            </section>
            <section>
                <h2 id="keyword">その他の数学キーワード</h2>
                <p>さらに別の数学を使って作品を作るときの索引です。</p>
                <ItemList>
                    {keywordItems.map((item) => (
                        <div key={ item.title }>
                            <dt>{ item.title }</dt>
                            <dd>{ item.text }</dd>
                        </div>
                    ))}
                </ItemList>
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
