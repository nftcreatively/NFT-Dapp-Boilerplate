const express = require('express');
const router = express.Router();
const applicationStore = require('./applications');

router.get('/summary', (req, res) => {
    // Paylaşılan applications dizisine eriş
    const allApplications = applicationStore.getApplications();

    let totalDebt = 0;
    const summary = {
        approvedCount: 0,
        pendingCount: 0,
        rejectedCount: 0,
        totalApplications: allApplications.length
    };

    allApplications.forEach(app => {
        // Durumları küçük harfe çevirerek karşılaştırma yapalım
        const status = app.status.toLowerCase();

        if (status === 'onaylandı') {
            totalDebt += 100;
            summary.approvedCount++;
        } else if (status === 'beklemede') {
            totalDebt += 25;
            summary.pendingCount++;
        } else if (status === 'reddedildi') {
            summary.rejectedCount++;
        }
    });

    res.json({
        totalDebt,
        ...summary
    });
});

module.exports = router;
