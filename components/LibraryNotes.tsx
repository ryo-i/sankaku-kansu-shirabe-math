import { ReactNode } from 'react';
import styled from 'styled-components';


export type LibraryLink = {
    href: string;
    label: string;
};


export type LibraryNote = {
    text?: ReactNode;
    code?: string;
    afterCode?: ReactNode;
    target?: string;
    links?: LibraryLink[];
};


type LibraryNotesProps = {
    three?: LibraryNote;
    pixi?: LibraryNote;
};


const Note = styled.div`
    pre {
        margin: 0 0 10px;
        padding: 10px;
        overflow-x: auto;
        background: #eee;
        border-radius: 5px;
        font-size: 12px;
        line-height: 1.5;
    }
`;


function LibraryNoteBody({ note }: { note: LibraryNote }) {
    return (
        <Note>
            { note.text ? <p>{ note.text }</p> : null }
            { note.code ? (
                <pre>
                    <code>{ note.code }</code>
                </pre>
            ) : null }
            { note.afterCode ? <p>{ note.afterCode }</p> : null }
            { note.target ? <p>読み先: { note.target }</p> : null }
            <p>【参考リンク】</p>
            <ul>
                { note.links && note.links.length > 0 ? (
                    note.links.map((link) => (
                        <li key={ link.href }>
                            <a href={ link.href }>{ link.label }</a>
                        </li>
                    ))
                ) : (
                    <li>-</li>
                ) }
            </ul>
        </Note>
    );
}


function LibraryNotes({ three, pixi }: LibraryNotesProps) {
    return (
        <>
            <details>
                <summary>Three.js では</summary>
                { three ? <LibraryNoteBody note={ three } /> : null }
            </details>
            <details>
                <summary>PixiJS では</summary>
                { pixi ? <LibraryNoteBody note={ pixi } /> : null }
            </details>
        </>
    );
}

export default LibraryNotes;
