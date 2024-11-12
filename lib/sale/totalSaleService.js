const totalSaleDao = require('./totalSaleDao');

const totalSaleService = {

    getTotalSaleData: (req, res) => {

        console.log("rendering chatting()");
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
    }




}

module.exports = totalSaleService;
