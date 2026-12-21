type WorkExamplesProps = {
    game: string;
    animation: string;
    generativeArt: string;
};


function WorkExamples({ game, animation, generativeArt }: WorkExamplesProps) {
    return (
        <section>
            <h2>作品での使用例</h2>
            <dl>
                <dt>ゲーム</dt>
                <dd>{ game }</dd>
                <dt>アニメーション</dt>
                <dd>{ animation }</dd>
                <dt>ジェネラティブアート</dt>
                <dd>{ generativeArt }</dd>
            </dl>
        </section>
    );
}

export default WorkExamples;
