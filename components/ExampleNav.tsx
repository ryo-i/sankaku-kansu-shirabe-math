import Link from 'next/link';
import styled from 'styled-components';
import { examples, examplePageTitle } from '../data/examples';
import cssVariables from '../styles/variables.json';


const variable = cssVariables.variable;

type ExampleNavProps = {
    examplePath: string;
};

const Nav = styled.nav`
    display: flex;
    align-items: stretch;
    width: 100%;
    margin-top: 24px;
    background: ${variable.bgColor_g};
    border-radius: 5px;
    overflow: hidden;
    a, .placeholder {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1 1 50%;
        min-width: 0;
        padding: 12px 16px;
        line-height: 1.4;
    }
    a {
        text-decoration: none;
        &:hover {
            opacity: 1;
            background: #e4e4e4;
        }
    }
    .previous {
        justify-content: flex-start;
        text-align: left;
    }
    .next {
        justify-content: flex-end;
        text-align: right;
        margin-left: auto;
    }
    .arrow {
        flex: none;
        font-size: 12px;
        line-height: 1;
    }
`;


function ExampleNav({ examplePath }: ExampleNavProps) {
    const index = examples.findIndex((example) => example.href === examplePath);
    const previous = index > 0 ? examples[index - 1] : null;
    const next = index >= 0 && index < examples.length - 1 ? examples[index + 1] : null;
    const isLast = index === examples.length - 1;

    if (index < 0) {
        return null;
    }

    return (
        <Nav>
            {previous ? (
                <Link
                    className="previous"
                    href={ previous.href }
                    aria-label={ '前へ: ' + examplePageTitle(previous) }
                >
                    <span className="arrow" aria-hidden="true">◀</span>
                    { examplePageTitle(previous) }
                </Link>
            ) : (
                <span className="placeholder" />
            )}
            {next ? (
                <Link
                    className="next"
                    href={ next.href }
                    aria-label={ '次へ: ' + examplePageTitle(next) }
                >
                    { examplePageTitle(next) }
                    <span className="arrow" aria-hidden="true">▶</span>
                </Link>
            ) : null}
            {isLast ? (
                <Link
                    className="next"
                    href="/next"
                    aria-label="次へ: 今後の展開例"
                >
                    今後の展開例
                    <span className="arrow" aria-hidden="true">▶</span>
                </Link>
            ) : null}
        </Nav>
    );
}

export default ExampleNav;
