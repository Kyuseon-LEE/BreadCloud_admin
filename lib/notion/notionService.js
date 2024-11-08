const notionDao = require('./notionDao');

const notionService = {
   getList: (req, res, pageNum, amount, category) => {
       console.log('[notionService] getList');
       notionDao.getList(req, res, pageNum, amount, category);
   },

   insertFaqData : (req, res) => {
    console.log("[notionService] insertFaqData");
    notionDao.insertFaqData(req, res);

   },
}

module.exports = notionService;
