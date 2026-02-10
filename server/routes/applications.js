const express = require('express');
const router = express.Router();

// Geçici veritabanı (in-memory)
let applications = [
    // Örnek veriler ekleyelim ki finans endpoint'i test edilebilsin
    { id: 1, clientName: 'Ali Veli', country: 'Almanya', visaType: 'Turistik', status: 'Onaylandı', createdAt: new Date() },
    { id: 2, clientName: 'Zeynep Çelik', country: 'İspanya', visaType: 'Öğrenci', status: 'Beklemede', createdAt: new Date() },
];
let nextId = 3;

// Tüm başvuruları getir
router.get('/', (req, res) => {
    res.json(applications);
});

// Yeni başvuru oluştur
router.post('/', (req, res) => {
    const { clientName, country, visaType, status } = req.body;
    if (!clientName || !country || !visaType || !status) {
        return res.status(400).json({ message: 'Lütfen tüm alanları doldurun.' });
    }

    const newApplication = {
        id: nextId++,
        clientName,
        country,
        visaType,
        status,
        createdAt: new Date()
    };
    applications.push(newApplication);
    res.status(201).json(newApplication);
});

// Belirli bir başvuruyu güncelle
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const application = applications.find(app => app.id === parseInt(id));
    if (!application) {
        return res.status(404).json({ message: 'Başvuru bulunamadı.' });
    }

    application.status = status;
    res.json(application);
});

// Belirli bir başvuruyu sil
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const initialLength = applications.length;
    applications = applications.filter(app => app.id !== parseInt(id));

    if (applications.length === initialLength) {
        return res.status(404).json({ message: 'Başvuru bulunamadı.' });
    }

    res.status(204).send(); // No Content
});

// Hem router'ı hem de başvurulara erişim sağlayan bir fonksiyonu export et
module.exports = {
    router: router,
    getApplications: () => applications
};
