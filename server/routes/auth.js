const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();

// Geçici veritabanı (in-memory)
const users = [];

// JWT Secret Key'i ortam değişkenlerinden al, yoksa varsayılan bir değer kullan
const JWT_SECRET = process.env.JWT_SECRET || 'default_secret_key_for_development';

// Acente Kayıt Endpoint'i
router.post('/register', async (req, res) => {
    try {
        const { email, password, companyName } = req.body;

        // Kullanıcı zaten var mı?
        const existingUser = users.find(user => user.email === email);
        if (existingUser) {
            return res.status(400).json({ message: 'Bu email adresi zaten kullanımda.' });
        }

        // Parolayı şifrele (hash)
        const hashedPassword = await bcrypt.hash(password, 10);

        // Yeni kullanıcıyı oluştur
        const newUser = {
            id: users.length + 1,
            email,
            password: hashedPassword,
            companyName
        };
        users.push(newUser);

        res.status(201).json({ message: 'Acente başarıyla kaydedildi.' });

    } catch (error) {
        res.status(500).json({ message: 'Sunucu hatası oluştu.' });
    }
});

// Acente Giriş Endpoint'i
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Kullanıcıyı bul
        const user = users.find(user => user.email === email);
        if (!user) {
            return res.status(400).json({ message: 'Geçersiz email veya parola.' });
        }

        // Parolayı kontrol et
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Geçersiz email veya parola.' });
        }

        // JWT (Token) oluştur
        const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
            expiresIn: '1h' // Token 1 saat geçerli olacak
        });

        res.json({ token });

    } catch (error) {
        res.status(500).json({ message: 'Sunucu hatası oluştu.' });
    }
});


module.exports = router;
