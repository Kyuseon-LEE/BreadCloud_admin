const router = require('express').Router();
const req = require('express/lib/request');
const totalSaleService = require('../lib/sale/totalSaleService');
const MonthSaleService = require('../lib/sale/monthSaleService.js');
const daySaleService = require('../lib/sale/daySaleService.js');
const PDFDocument = require('pdfkit');
const monthSaleService = require('../lib/sale/monthSaleService.js');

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
    MonthSaleService.getmonthsaleFromCategory(req, res);
})
router.post('/getMonthSaleFromAge', (req, res) => {
    MonthSaleService.getMonthSaleFromAge(req, res);
})
router.post('/getTopMonthMember', (req, res) => {
    MonthSaleService.getTopMonthMember(req, res);
}),

//하루
router.get('/daySale', (req, res) => {
    res.render('sale/daySale');
});
router.post('/getDaySaleData', (req, res) => {
    daySaleService.getDaySaleData(req, res);
});
router.post('/getDayMemberCount', (req, res) => {
    daySaleService.getDayMemberCount(req, res);
});
router.post('/getDaySaledataFromGender', (req, res) => {
    daySaleService.getDaySaledataFromGender(req, res);
})
router.post('/getDaysaleFromCategory', (req, res) => {
    daySaleService.getDaysaleFromCategory(req, res);
})
router.post('/getDaySaleFromAge', (req, res) => {
    daySaleService.getDaySaleFromAge(req, res);
})
router.post('/getTopDayMember', (req, res) => {
    daySaleService.getTopDayMember(req, res);
}),

//pdf
router.post('/pdf', (req, res) => {
    totalSaleService.downloadTotalPdf(req, res);
  });
router.post('/monthPdf', (req, res) => {
    monthSaleService.downloadTotalPdf(req, res);
})
router.post('/dayPdf', (req, res) => {
    daySaleService.downloadDayPdf(req, res);
})
//excel
router.post('/excelDownload', (req, res) => {
    totalSaleService.excelDownload(req, res);
})
router.post('/monthExcelDownload', (req, res) => {
    monthSaleService.monthExcelDownload(req, res);
})
router.post('/dayExcelDownload', (req, res) => {
    daySaleService.dayExcelDownload(req, res);
})
  

module.exports = router;

