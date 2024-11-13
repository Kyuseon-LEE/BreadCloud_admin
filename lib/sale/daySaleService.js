const daySaleDao = require('./daySaleDao');

const daySaleService = {

    getDaySaleData: (req, res) => {
        daySaleDao.getDaySaleData(req, res);
    },
    getDayMemberCount : (req, res) => {
        daySaleDao.getDayMemberCount(req, res);
    },
    getDaySaledataFromGender : (req, res) => {
        daySaleDao.getDaySaledataFromGender(req, res);
    },
    getDaysaleFromCategory : (req, res) => {
        daySaleDao.getDaysaleFromCategory(req, res);
    },
    getDaySaleFromAge : (req, res) => {
        daySaleDao.getDaySaleFromAge(req, res);
    },
    getTopDayMember : (req, res) => {
        daySaleDao.getTopDayMember(req, res);
    },
    downloadDayPdf : (req, res) => {
        daySaleDao.downloadDayPdf(req, res);
    },
    dayExcelDownload : (req, res) => {
        daySaleDao.dayExcelDownload(req, res);
    }





}

module.exports = daySaleService;
