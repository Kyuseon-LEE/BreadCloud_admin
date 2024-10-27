const CLASS_NAME = '[memberService]';
const statusConfig = require('../../config/statusConfig');
const bcrypt = require('bcrypt');
const memberDao = require('./memberDao');

const memberService = {
    getPartAndPositionData: async () => {
        console.log(CLASS_NAME.concat('getPartAndPositionData()'));
        try {
            let adminPartData = await memberDao.selectAdminPart();
            if (adminPartData) {
                let adminPositionData = await memberDao.selectAdminPosition();

                return {
                    adminPartData,
                    adminPositionData
                };
            }
        } catch (err) {
            console.log(CLASS_NAME.concat('getPartAndPositionData() DB_ERROR'));
            return statusConfig.DB_ERROR;
        }

    },

    signupConfirm: async (req) => {
        console.log(CLASS_NAME.concat('signupConfirm()'));

        let post = req.body;
        let state = [post.a_id];

        let isMember = await memberDao.adminDuplicateCheck(state)
        if (isMember)
            return statusConfig.EXIST_ID;

        else {
            let state = [
                post.a_id,
                bcrypt.hashSync(post.a_pw, 10),
                post.a_phone,
                post.a_mail,
                post.a_part,
                post.a_position
            ];

            let result = await memberDao.insertNewAdmin(state);
            if (result > 0)
                return statusConfig.JOIN_SUCCESS;
            else
                return statusConfig.JOIN_FAIL;
        }


    }
}

module.exports = memberService;