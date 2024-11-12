const monthSaleDao = require('./monthSaleDao');

const monthSaleService = {

    getMonthSaleData: (req, res) => {
        monthSaleDao.getMonthSaleData(req, res);
    },
    getMonthMemberCount : (req, res) => {
        monthSaleDao.getMonthMemberCount(req, res);
    },
    getMonthSaledataFromGender : (req, res) => {
        monthSaleDao.getMonthSaledataFromGender(req, res);
    },
    getmonthsaleFromCategory : (req, res) => {
        monthSaleDao.getMonthsaleFromCategory(req, res);
    },
    getMonthSaleFromAge : (req, res) => {
        monthSaleDao.getMonthSaleFromAge(req, res);
    },
    getTopMonthMember : (req, res) => {
        monthSaleDao.getTopMonthMember(req, res);
    },





}

module.exports = monthSaleService;
