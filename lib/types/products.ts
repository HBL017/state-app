export type ProductResponse = {
    id: number;
    title: string;
    slug: string;
    description: string;
    price: number;
    category: Category;
    image: string[];
    createdAt: string;
    updatedAt: string;
};

export type Category = {
    id: number;
    name: string;
    slug: string;
    createdAt: string;
    updatedAt: string;
}