require('dotenv').config();

const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(express.static('src/main/resources/static'));
app.use(cors());
app.use(express.json());

// 1. Конфигурация на връзката с MySQL
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    ssl: {
            rejectUnauthorized: false // Това позволява на Render да се свърже сигурно
        }
});

// Проверка на връзката
db.connect(err => {
    if (err) {
        console.error('Грешка при свързване с MySQL:', err.message);
        return;
    }
    console.log('Успешно свързване с MySQL Workbench!');
});

// 2. Ендпоинт за взимане на всички продукти с техните стилове
app.get('/api/products', (req, res) => {
    const sql = `
        SELECT p.id, p.name, p.price, p.description, p.category_id,
               c.name as category,
               GROUP_CONCAT(ps.image_url ORDER BY ps.id) as images,
               GROUP_CONCAT(ps.stock ORDER BY ps.id) as stock
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN product_styles ps ON p.id = ps.product_id
        GROUP BY p.id, p.name, p.price, p.description, p.category_id, c.name
    `;

    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send("Грешка в сървъра");
        }

        const products = results.map(p => ({
            ...p,
            images: p.images ? p.images.split(',') : [],
            stock: p.stock ? p.stock.split(',').map(Number) : [0, 0, 0]
        }));

        res.json(products);
    });
});

// 3. Ендпоинт за детайли на конкретен продукт
app.get('/api/products/:id', (req, res) => {
    const productId = req.params.id;
    const sql = `
        SELECT p.id, p.name, p.price, p.description, p.category_id,
               c.name as category,
               GROUP_CONCAT(ps.image_url ORDER BY ps.id) as images,
               GROUP_CONCAT(ps.stock ORDER BY ps.id) as stock
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN product_styles ps ON p.id = ps.product_id
        WHERE p.id = ?
        GROUP BY p.id, p.name, p.price, p.description, p.category_id, c.name
    `;

    db.query(sql, [productId], (err, results) => {
        if (err) return res.status(500).send(err);
        if (results.length === 0) return res.status(404).send("Продуктът не е намерен");

        const p = results[0];
        const formattedProduct = {
            ...p,
            images: p.images ? p.images.split(',') : [],
            stock: p.stock ? p.stock.split(',').map(Number) : [0, 0, 0]
        };

        res.json(formattedProduct);
    });
});

const PORT = process.env.PORT || 3000;

app.post('/api/products/:id/reduce-stock', (req, res) => {
    const productId = req.params.id;
    const { styleName, quantity } = req.body; // Получаваме името на стила (Classic/Neon/Blueprint)

    // 1. Проверяваме наличността за този конкретен продукт и стил
    const checkSql = `SELECT stock FROM product_styles WHERE product_id = ? AND style_name = ?`;

    db.query(checkSql, [productId, styleName], (err, results) => {
        if (err) return res.status(500).json({ error: "Грешка в базата данни" });
        if (results.length === 0) return res.status(404).json({ error: "Продуктът или стилът не са намерени" });

        const currentStock = results[0].stock;

        if (currentStock < quantity) {
            return res.status(400).json({ error: `Няма достатъчно наличност! Налични: ${currentStock}` });
        }

        // 2. Изпълняваме намаляването само ако има достатъчно
        const updateSql = `UPDATE product_styles SET stock = stock - ? WHERE product_id = ? AND style_name = ?`;

        db.query(updateSql, [quantity, productId, styleName], (err, updateResult) => {
            if (err) return res.status(500).json({ error: "Грешка при обновяване" });

            console.log(`Обновена наличност за продукт ${productId}, стил ${styleName}. Купено: ${quantity}`);
            res.json({ success: true });
        });
    });
});

app.listen(PORT, () => {
    console.log(`Сървърът работи на http://localhost:63342`);
});