import Link from 'next/link';
import Concepts from '../data/concepts.json';


type ConceptRefsProps = {
    examplePath: string;
};


function ConceptRefs({ examplePath }: ConceptRefsProps) {
    const concepts = Concepts.filter((concept) => concept.examples.includes(examplePath));

    if (concepts.length === 0) {
        return null;
    }

    return (
        <section>
            <h2>参照</h2>
            <ul>
                {concepts.map((concept) => {
                    const homeHref = concept.tab
                        ? '/?tab=' + concept.tab
                        : '/#' + concept.aboutId;

                    return (
                    <li key={ concept.aboutId }>
                        <Link href={ '/about#' + concept.aboutId }>{ concept.name }</Link>
                        {' | '}
                        <Link href={ homeHref }>Home</Link>
                    </li>
                    );
                })}
            </ul>
        </section>
    );
}

export default ConceptRefs;
