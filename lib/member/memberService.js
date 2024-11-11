const CLASS_NAME = '[memberService]';
const statusConfig = require('../../config/statusConfig');
const bcrypt = require('bcrypt');
const memberDao = require('./memberDao');
const req = require("express/lib/request");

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


    },

    getAdminCount: async () => {
        console.log(CLASS_NAME.concat('getAdminCount()'));

        try {
            return await memberDao.selectAdminCount();
        } catch (err) {
            console.log(err);
            return statusConfig.DB_ERROR;
        }
    },

    managementPage: async (req) => {
        console.log(CLASS_NAME.concat('managementPage()'));

        const rowsPerPage = 10;
        const page = parseInt(req.params.page, 10);
        const offset = (page - 1) * rowsPerPage;
        try {
            let adminData = await memberDao.selectAdminDataByOffset(offset, rowsPerPage);

            if (adminData !== undefined)
                return { adminData: adminData };

            else
                return statusConfig.DB_ERROR;

        } catch (err) {
            console.log(err);
            return statusConfig.DB_ERROR;
        }
    },

    getMetadata: async () => {
        console.log(CLASS_NAME.concat('getMetadata'));
        try {
            const adminPartData = await memberDao.selectAdminPart();
            const adminPositionData = await memberDao.selectAdminPosition();
            const adminStatus = await memberDao.selectAdminStatus();
            return { adminPartData, adminPositionData, adminStatus }

        } catch (err) {
            console.log(err);
            return statusConfig.DB_ERROR;
        }
    },

    updatePart: (req) => {
        console.log(CLASS_NAME.concat('updatePart'));

        let state = [req.body.a_part, req.body.a_id];
        try {
            return memberDao.updateAdminPart(state);
        } catch (err) {
            return statusConfig.DB_ERROR;
        }


    },

    updatePosition: (req) => {
        console.log(CLASS_NAME.concat('updatePosition'));

        let state = [req.body.a_position, req.body.a_id];
        try {
            return memberDao.updateAdminPosition(state);

        } catch (err) {
            return statusConfig.DB_ERROR;

        }


    },

    updateStatus: (req) => {
        console.log(CLASS_NAME.concat('updateStatus'));

        let state = [req.body.as_no, req.body.a_id];
        try {
            return memberDao.updateAdminStatus(state);

        } catch (err) {
            return statusConfig.DB_ERROR;

        }

    },

    getMemberGradeList: async () => {
        console.log(CLASS_NAME.concat('getMemberGradeList()'));

        try {
            return await memberDao.selectMemberGrade();

        } catch (err) {
            console.log(err);
            return statusConfig.DB_ERROR;

        }

    },

    gradeAddConfirm: async (req) => {
        console.log(CLASS_NAME.concat('gradeAddConfirm()'));
        let post = req.body;
        let state = [post.mg_name, post.mg_min_payment, post.mg_max_payment];

        try {
            return await memberDao.insertNewMemberGrade(state);

        } catch (err) {
            console.log(err)
            return err;
        }
    },

    getGradeData: async (req) => {
        console.log(CLASS_NAME.concat('getGradeData()'));
        let mg_no = [req.query.mg_no];

        try {
            return await memberDao.selectMemberGradeByMgNo(mg_no);

        } catch (err) {
            console.log(err)
            return err;
        }
    },

    gradeModifyConfirm: async (req) => {
        console.log(CLASS_NAME.concat('gradeModifyConfirm()'));
        let post = req.body;
        let state = [post.mg_name, Number(post.mg_min_payment), post.mg_max_payment, Number(post.mg_no)];
        console.log('state ==>', state)
        try {
            return await memberDao.updateMemberGrade(state);

        } catch (err) {
            console.log(err)
            return err;
        }
    },

    gradeDeleteConfirm: async (req) => {
        console.log(CLASS_NAME.concat('gradeDeleteConfirm()'));

        let state = [req.body.mg_no];
        try {
            return await memberDao.deleteMemberGradeByMgNo(state);

        } catch (err) {
            console.log(err)
            return err;
        }
    },

    getAllUserList: async (req) => {
        console.log(CLASS_NAME.concat('getAllUserList()'));
        const { currentPage = 1, pageSize = 10 } = req.body;
        const offset = (currentPage - 1) * pageSize;

        try {
            const memberGrade = await memberDao.selectMemberGrade();
            const totalCount = await memberDao.selectAllUserCount();
            const userList = await memberDao.selectAllUser(pageSize, offset);
            console.log('totalCount ==>', totalCount);
            return { totalCount, userList, memberGrade }

        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            return err;
        }
    }
}

module.exports = memberService;