import Link from 'next/link';
import Concepts from '../data/concepts.json';
import { examplePageTitle, getExample } from '../data/examples';


type ConceptExamplesProps = {
    aboutId: string;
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
            {concept.examples.map((examplePath, index) => {
                const example = getExample(examplePath);

                return (
                <span key={ examplePath }>
                    { index > 0 ? '、' : null }
                    <Link href={ examplePath }>{ examplePageTitle(example) }</Link>
                </span>
                );
            })}
        </p>
    );
}

export default ConceptExamples;
