import { Prisma, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();


function getRandomInt(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

const createProducts = async () => {
    const categories = await prisma.category.findMany({
        include: {
            parentCategory: true,
            childrenCategories: true,
        },
    });

    await Promise.all(
        categories.map(async (category) => {
            Array.from({ length: getRandomInt(3, 10) }).forEach(async () => {
                const categoryArray = [category, category.parentCategory, ...category.childrenCategories].filter((cat) => cat !== null) ;

                await prisma.product.create({
                    data: {
                        name: `Product ${category.name} ${getRandomInt(1, 100)}`,
                        price: getRandomInt(10, 1000),
                        categories: {
                            connect: categoryArray.slice(0, getRandomInt(0, categoryArray.length)).map((category) => ({ id: category.id }))
                        }
                    },
                });
            })
        })
    )
}


const main = async () => {
    await createProducts();
    console.log('Products created');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });