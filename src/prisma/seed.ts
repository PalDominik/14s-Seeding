import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import 'dotenv/config'
import { AllergyType, PrismaClient } from '../generated/prisma/client.js';
import { Faker, hu } from '@faker-js/faker'
const faker = new Faker ({locale: hu})

    const adapter = new PrismaMariaDb({
      host: process.env.DATABASE_HOST,
      user: process.env.DATABASE_USER,
      password: process.env.DATABASE_PASSWORD,
      port: Number(process.env.DATABASE_PORT),
      database: process.env.DATABASE_DB,
    });

    const db = new PrismaClient({adapter})

    async function main() {
        try{
            console.log('GatyFost az Darabos')
            const categories = [
                'cakes',
                'fruits',
                'cheese',
                'frozen',
                'toys',
            ]
            await db.category.createMany({
                data: categories.map(c => ({name: c}))
            })

            for(let i = 0; i < 100; i++)
            {
                await db.product.create({
                    data: {
                        name: faker.commerce.product(),
                        price: faker.number.int({
                            min: 1000,
                            max: 25000,
                            multipleOf: 500
                        }),
                        saleStart: faker.date.soon(),
                        categoryId: faker.number.int({min: 1, max: 5}),
                        allergy: faker.helpers.enumValue(AllergyType)
                    }
                })
            }
            for(let i = 0; i < 15; i++)
                {
                    //gym
                    var address = `${faker.location.zipCode('####')} ${faker.location.streetAddress()}`
                    
                    await db.gym.create({
                    data : {
                        city_name: faker.location.city(),
                        address: address,
                        name: faker.company.name(),
                        daily_fee: faker.number.int({min: 1800, max: 3900, multipleOf: 250}),
                        mothly_fee: faker.number.int({min: 9500, max: 26500, multipleOf: 500}),
                    }
                })
            }
            
            var id_list = []
            for(let i = 0; i < 25; i++)
            {
                var id = `${faker.number.int({min:1, max: 80})}_${faker.lorem.word({length:{min: 2, max: 10}})}_${i}`
                //equipment
                id_list.push(id)
                await db.equipment.create({
                    data: {
                        id: id,
                        name: faker.commerce.product(),
                        purchuse_date: faker.date.past(),
                        lended_id: faker.number.int({min: 0, max: 25}),
                    }
                })
            }

            for(let i = 0; i < 25; i++)
            {
                //lending
            }

        }  finally {
            db.$disconnect();
        }
    }

    main();