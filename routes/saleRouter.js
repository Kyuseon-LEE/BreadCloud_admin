const router = require('express').Router();
const req = require('express/lib/request');
const totalSaleService = require('../lib/sale/totalSaleService')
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
    console.log("###########")
    totalSaleService.getTotalsaleFromCategory(req, res);
})


module.exports = router;

