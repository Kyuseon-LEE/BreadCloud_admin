const CLASS_NAME = '[memberController]';
const memberService = require('./memberService');
const statusConfig = require('../../config/statusConfig');

const memberController = {
    signup: async (req, res) => {
        console.log(CLASS_NAME.concat('signup()'));
        let selectData = await memberService.getPartAndPositionData();

        res.render('member/signup', {selectData: selectData});
    },

    signupConfirm: async (req, res) => {
        console.log(CLASS_NAME.concat('signupConfirm()'));

        let result = await memberService.signupConfirm(req);
        console.log('result ==>', result);
        if (result === statusConfig.DB_ERROR) {
            res.render('member/fail');

        } else if (result === statusConfig.EXIST_ID) {
            res.render('member/fail');

        } else if (result === statusConfig.JOIN_SUCCESS) {
            res.render('member/success');

        } else {
            res.render('member/fail')
        }
    }
}

module.exports = memberController;