const router = require('express').Router();
const req = require('express/lib/request');
const totalSaleService = require('../lib/sale/totalSaleService');
const MonthSaleService = require('../lib/sale/monthSaleService.js')
router.get('/totalSale', (req, res) => {
    res.render('sale/totalSale');
});
router.post('/getTotalSaleData', (req, res) => {
    totalSaleService.getTotalSaleData(req, res);
})
router.post('/getMemberCount', (req,res) => {
    totalSaleService.getMemberCount(req, res);
})
router.post('/getSaledataFromGender', (req, res) => {
    totalSaleService.getSaledataFromGender(req, res);
})
router.post('/getTotalsaleFromCategory', (req, res) => {
    totalSaleService.getTotalsaleFromCategory(req, res);
})
router.post('/getTotalSaleFromAge', (req, res) => {
    totalSaleService.getTotalSaleFromAge(req, res);
})
router.post('/getTopMember', (req, res) => {
    totalSaleService.getTopMember(req, res);
}),
// 월별
router.get('/monthSale', (req, res) => {
    res.render('sale/monthSale');
});
router.post('/getMonthSaleData', (req, res) => {
    MonthSaleService.getMonthSaleData(req, res);
});
router.post('/getMonthMemberCount', (req, res) => {
    MonthSaleService.getMonthMemberCount(req, res);
});
router.post('/getMonthSaledataFromGender', (req, res) => {
    MonthSaleService.getMonthSaledataFromGender(req, res);
})
router.post('/getMonthsaleFromCategory', (req, res) => {
    MonthSaleService.getMonthsaleFromCategory(req, res);
})
router.post('/getMonthSaleFromAge', (req, res) => {
    MonthSaleService.getMonthSaleFromAge(req, res);
})
router.post('/getTopMonthMember', (req, res) => {
    totalSaleService.getTopMonthMember(req, res);
}),

module.exports = router;

