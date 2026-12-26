import Link from 'next/link';
import Concepts from '../data/concepts.json';


type ConceptExamplesProps = {
    aboutId: string;
};

const exampleTitles: { [path: string]: string } = {
    '/examples/orbit': '時間で回す単位円',
    '/examples/circle': '半径と円周上の配置',
    '/examples/move': '斜めに進む',
    '/examples/look': 'マウスの方を向く',
    '/examples/wave': '波',
    '/examples/distance': '距離と当たり判定',
    '/examples/sphere': '球面の1点',
};


function ConceptExamples({ aboutId }: ConceptExamplesProps) {
    const concept = Concepts.find((item) => item.aboutId === aboutId);

    if (!concept || concept.examples.length === 0) {
        return null;
    }

    return (
        <p>
            この知識を使う応用:
            {' '}
            {concept.examples.map((examplePath, index) => (
                <span key={ examplePath }>
                    { index > 0 ? '、' : null }
                    <Link href={ examplePath }>{ exampleTitles[examplePath] }</Link>
                </span>
            ))}
        </p>
    );
}

export default ConceptExamples;
