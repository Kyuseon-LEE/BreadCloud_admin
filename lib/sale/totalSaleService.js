const totalSaleDao = require('./totalSaleDao');

const totalSaleService = {

    getTotalSaleData: (req, res) => {
        totalSaleDao.getTotalSaleData(req, res);
    },
    getMemberCount : (req, res) => {
        totalSaleDao.getMemberCount(req, res);
    },
    getSaledataFromGender : (req, res) => {
        totalSaleDao.getSaledataFromGender(req, res);
    },
    getTotalsaleFromCategory : (req, res) => {
        totalSaleDao.getTotalsaleFromCategory(req, res);
    },
    getTotalSaleFromAge : (req, res) => {
        totalSaleDao.getTotalSaleFromAge(req, res);
    },
    getTopMember : (req, res) => {
        totalSaleDao.getTopMember(req, res);
    },
    downloadTotalPdf : (req, res) => {
        totalSaleDao.downloadTotalPdf(req ,res);
    },
    excelDownload : (req, res) => {
        totalSaleDao.excelDownload(req ,res);
    }

}

module.exports = totalSaleService;
