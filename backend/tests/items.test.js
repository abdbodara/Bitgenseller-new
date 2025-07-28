const request = require('supertest');
const fs = require('fs').promises;
const path = require('path');
const app = require('../src/app');
const { cleanupWatch } = require('../src/routes/stats');

const DATA_PATH = path.resolve(__dirname, '../../data/items.json');

const seedTestData = async (data) => {
    await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2));
};

describe('Items API', () => {
    const testData = [
        { id: 1, name: "Smartphone", category: "Electronics", price: 699 },
        { id: 2, name: "Laptop", category: "Electronics", price: 999 },
        { id: 3, name: "Tablet", category: "Electronics", price: 450 },
        { id: 4, name: "Smartwatch", category: "Electronics", price: 199 },
        { id: 5, name: "Bluetooth Speaker", category: "Electronics", price: 89 },
        { id: 6, name: "Wireless Earbuds", category: "Electronics", price: 129 },
        { id: 7, name: "Gaming Console", category: "Electronics", price: 499 },
        { id: 8, name: "4K Monitor", category: "Electronics", price: 379 },
        { id: 9, name: "Mechanical Keyboard", category: "Electronics", price: 110 },
        { id: 10, name: "Wireless Mouse", category: "Electronics", price: 49 },
        { id: 11, name: "External SSD", category: "Electronics", price: 150 },
        { id: 12, name: "Digital Camera", category: "Electronics", price: 599 },
        { id: 13, name: "Drone", category: "Electronics", price: 799 },
        { id: 14, name: "Smart TV", category: "Electronics", price: 899 },
        { id: 15, name: "Projector", category: "Electronics", price: 325 },
        { id: 16, name: "VR Headset", category: "Electronics", price: 399 },
        { id: 17, name: "Fitness Tracker", category: "Electronics", price: 149 },
        { id: 18, name: "Noise Cancelling Headphones", category: "Electronics", price: 249 },
        { id: 19, name: "Router", category: "Electronics", price: 89 },
        { id: 20, name: "Portable Charger", category: "Electronics", price: 39 }
    ];

    beforeEach(async () => {
        await seedTestData(testData);
    });

    describe('GET /api/items', () => {
        it('should return all items', async () => {
            const res = await request(app).get('/api/items');
            expect(res.statusCode).toBe(200);
            expect(res.body.items.length).toBe(10);
        });

        it('should filter by query param `q`', async () => {
            const res = await request(app).get('/api/items?q=lap');
            expect(res.statusCode).toBe(200);
            expect(res.body.items).toEqual([
                expect.objectContaining({ name: 'Laptop' })
            ]);
        });

        it('should respect limit param', async () => {
            const res = await request(app).get('/api/items?limit=1');
            expect(res.body.items.length).toBe(1);
        });
    });

    describe('GET /api/items/:id', () => {
        it('should return a single item by id', async () => {
            const res = await request(app).get('/api/items/2');
            expect(res.statusCode).toBe(200);
            expect(res.body.name).toBe('Laptop');
        });

        it('should return 404 for unknown id', async () => {
            const res = await request(app).get('/api/items/999');
            expect(res.statusCode).toBe(404);
        });
    });

    describe('POST /api/items', () => {
        it('should create a new item', async () => {
            const newItem = { name: 'CPU', price: 2000 };
            const res = await request(app).post('/api/items').send(newItem);
            expect(res.statusCode).toBe(201);
            expect(res.body).toHaveProperty('id');
            expect(res.body.name).toBe('CPU');
        });

        it('should return 400 if name is missing', async () => {
            const res = await request(app).post('/api/items').send({});
            expect(res.statusCode).toBe(400);
            expect(res.body).toHaveProperty('error');
        });
    });

    afterAll(() => {
        cleanupWatch(); // Removes fs watcher
    });
});
