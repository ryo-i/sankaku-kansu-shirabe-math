export type Example = {
    number: number;
    href: string;
    title: string;
    text: string;
};


export const examples: Example[] = [
    {
        number: 1,
        href: '/examples/orbit',
        title: '時間で回す単位円',
        text: '止まった角度を、時間で進む回転にします。',
    },
    {
        number: 2,
        href: '/examples/circle',
        title: '半径と円周上の配置',
        text: '半径を変え、円周上に点を等間隔で置きます。',
    },
    {
        number: 3,
        href: '/examples/move',
        title: '斜めに進む',
        text: '角度と速さから、斜めの移動を作ります。',
    },
    {
        number: 4,
        href: '/examples/look',
        title: 'マウスの方を向く',
        text: '座標から角度を求め、対象の方を向きます。',
    },
    {
        number: 5,
        href: '/examples/wave',
        title: '波',
        text: 'sin を高さにして、繰り返しの上下動を作ります。',
    },
    {
        number: 6,
        href: '/examples/distance',
        title: '距離と当たり判定',
        text: '2点の距離で、接触や近さを判定します。',
    },
    {
        number: 7,
        href: '/examples/sphere',
        title: '球面の1点',
        text: '緯度と経度から、球面上の位置を決めます。',
    },
];


export function examplePageTitle(example: Example) {
    return example.number + '. ' + example.title;
}


export function getExample(href: string) {
    const example = examples.find((item) => item.href === href);

    if (!example) {
        throw new Error('unknown example: ' + href);
    }

    return example;
}


export function getExampleByNumber(number: number) {
    const example = examples.find((item) => item.number === number);

    if (!example) {
        throw new Error('unknown example: ' + number);
    }

    return example;
}
