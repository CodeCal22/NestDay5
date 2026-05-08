export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
}

export const productsData: Product[] = [
    {
        id: 1,
        name: 'MOTOROLA Edge 70 Fusion ',
        description: '(Pantone BLUE SURF, 128 GB) (8 GB RAM)',
        price: 699.99,
        imageUrl: 'https://rukminim2.flixcart.com/fk-p-flap/680/760/image/2cccf507e1908cb3.jpg?q=60'
    },
    {
        id: 2,
        name: 'Ai+ Pulse 2',
        description: '(Blue, 64 GB) (4 GB RAM)',
        price: 1299.99,
        imageUrl: 'https://rukminim2.flixcart.com/fk-p-flap/680/760/image/38e430924a608982.jpg?q=60'
    },
    {
        id: 3,
        name: 'MOTOROLA g35 5G',
        description: '(Leaf Green, 128 GB) (4 GB RAM)',
        price: 1499.99,
        imageUrl: 'https://rukminim2.flixcart.com/fk-p-flap/680/760/image/bf14320629e400fd.png?q=60'
    },
    {
        id: 4,
        name: 'realme GT 7T',   
        description: '(IceSense Black, 256 GB) (8 GB RAM)',
        price: 1799.99,
        imageUrl: 'https://rukminim2.flixcart.com/fk-p-flap/680/760/image/9db83a7974fa4c73.jpg?q=60'
    },
    {
        id: 5,
        name: 'MOTOROLA Edge 60 Pro ',
        description: '(Pantone Sparkling Grape, 256 GB) (8 GB RAM)',
        price: 1999.99,
        imageUrl: 'https://rukminim2.flixcart.com/fk-p-flap/680/760/image/03060ec4a650e37d.jpg?q=60'
    },
    {
        id: 6,
        name: 'OPPO K14 5G',
        description: '(Prism Violet, 128 GB) (6 GB RAM)',
        price: 2199.99,
        imageUrl: 'https://rukminim2.flixcart.com/fk-p-flap/680/760/image/0cafff93302279fd.jpg?q=60'
    }
];