import { Prisma, PrismaClient } from '@prisma/client';

const categoryParent : Prisma.CategoryCreateInput[] = [

    {
        name: 'Laptops',
    },
    {
        name: 'Smartphones',
    },
    {
        name: 'Tablets',
    },
]

const categoryChild : Prisma.CategoryCreateInput[][] = [
    [
        {
            name: 'Gaming Laptops',
            parentCategory: {
                connect: {
                    name: 'Laptops',
                },
            },
        },
        {
            name: 'Ultrabooks',
            parentCategory: {
                connect: {
                    name: 'Laptops',
                },
            },
        },
        {
            name: '2-in-1 Laptops',
            parentCategory: {
                connect: {
                    name: 'Laptops',
                },
            },
        }
    ],

    [
        {
            name: 'Android Smartphones',
            parentCategory: {
                connect: {
                    name: 'Smartphones',
                },
            },
        },
        {
            name: 'iOS Smartphones',
            parentCategory: {
                connect: {
                    name: 'Smartphones',
                },
            },
        },
        {
            name: 'Windows Smartphones',
            parentCategory: {
                connect: {
                    name: 'Smartphones',
                },
            },
        }
    ],
    [
        {
            name: 'Android Tablets',
            parentCategory: {
                connect: {
                    name: 'Tablets',
                },
            },
        },
        {
            name: 'iOS Tablets',
            parentCategory: {
                connect: {
                    name: 'Tablets',
                },
            },
        },
        {
            name: 'Windows Tablets',
            parentCategory: {
                connect: {
                    name: 'Tablets',
                },
            },
        }
    ]
]

const prisma = new PrismaClient();

const createCategories = async () => {
    //create parent categories
    await Promise.all(
        categoryParent.map(async (category) => {
            return await prisma.category.create({
                data: category,
            });
        }
    )
    );

    //create child categories

    await Promise.all(
        categoryChild.map(async (categories) => {
            return await Promise.all(
                categories.map(async (category) => {
                    return await prisma.category.create({
                        data: category,
                    });
                })
            );
        })
    );
}

const main = async () => {
    await createCategories();
    console.log('Categories created successfully');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });