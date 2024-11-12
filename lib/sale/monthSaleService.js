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
        monthSaleDao.getmonthsaleFromCategory(req, res);
    },
    getMonthSaleFromAge : (req, res) => {
        monthSaleDao.getMonthSaleFromAge(req, res);
    },
    getTopMember : (req, res) => {
        monthSaleDao.getTopMember(req, res);
    },
    getMonthsaleFromCategory : (req, res) => {
        monthSaleDao.getMonthsaleFromCategory(req, res);
    }




}

module.exports = monthSaleService;
