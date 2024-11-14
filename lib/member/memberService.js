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
    },

    getGradeStatus: async () => {
        console.log(CLASS_NAME.concat('getGradeStatus()'));
        try {
            return await memberDao.selectMemberGradeCount();
        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            return err;
        }

    },

    getAdminPartInfo: async () => {
        console.log(CLASS_NAME.concat('getAdminPartInfo()'));
        let adminPart = {}
        try {
            adminPart.count = await memberDao.selectAdminPartInfo();
            adminPart.part = await memberDao.selectAdminPart();
            return adminPart;
        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            return err;
        }
    },

    adminPartAddConfirm: async (req) => {
        console.log(CLASS_NAME.concat('adminPartAddConfirm()'));
        let state = [req.body.part_name];
        try {
            return await memberDao.insertNewAdminPart(state);
        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            return err;
        }
    },

    getAdminPart: async (req) => {
        console.log(CLASS_NAME.concat('getAdminPart()'));
        let part_no = [req.query.part_no];
        try {
            return await memberDao.selectAdminPartByPartNo(part_no);
        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            return err;
        }
    },
    adminPartModifyConfirm: async (req) => {
        console.log(CLASS_NAME.concat('adminPartModifyConfirm()'));
        let state = [req.body.part_name, req.body.part_no];

        console.log(state);
        try {
            return await memberDao.updateAdminPartTable(state);
        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            return err;
        }

    },
    adminPartDeleteConfirm: async (req) => {
        console.log(CLASS_NAME.concat('adminPartDeleteConfirm()'));
        let state = [req.body.part_no];
        console.log('state ==>', state);
        try {
            return await memberDao.deleteAdminPart(state);
        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            return err;
        }
    },
    getPositionInfo: async () => {
        console.log(CLASS_NAME.concat('getPositionInfo()'));
        try {
            return await memberDao.selectAdminPosition();
        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            return err;
        }
    },
    adminPositionAddConfirm: async (req) => {
        console.log(CLASS_NAME.concat('adminPositionAddConfirm()'));
        let state = [req.body.position_name];
        try {
            return await memberDao.insertNewAdminPosition(state);
        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            return err;
        }
    },
    getAdminPosition: async (req) => {
        console.log(CLASS_NAME.concat('getAdminPosition()'));
        let position_no = [req.query.position_no];
        try {
            return await memberDao.selectAdminPositionByPositionNo(position_no);
        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            return err;
        }
    },

    adminPositionModifyConfirm: async (req) => {
        console.log(CLASS_NAME.concat('adminPositionModifyConfirm()'));
        let state = [req.body.position_name, req.body.position_no];

        console.log(state);
        try {
            return await memberDao.updateAdminPositionTable(state);
        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            return err;
        }
    },

    adminPositionDeleteConfirm: async (req) => {
        console.log(CLASS_NAME.concat('adminPositionDeleteConfirm()'));
        let state = [req.body.position_no];
        try {
            return await memberDao.deleteAdminPosition(state);
        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            return err;
        }
    },

    adminPasswordCheck: async (req) => {
        console.log(CLASS_NAME.concat('adminPasswordCheck()'));

        let a_no = [req.body.a_no];
        try {
            let admin = await memberDao.selectAdminPartByAno(a_no);
            if (await bcrypt.compare(req.body.a_pw, admin.A_PW)) {
                console.log('PASSWORD MATCH SUCCESS');
                return 1
            } else {
                console.log('PASSWORD MISS MATCH');
                return 0
            }

        } catch (err) {
            console.log(err)
            throw err;
        }
    },
    modifyConfirm: async (req) => {
        console.log(CLASS_NAME.concat('modifyConfirm()'));

        let state = [req.body.a_phone, req.body.a_mail, req.body.a_part, req.body.a_position, req.body.a_no];
        console.log('state==> ', state);
        try {
            return await memberDao.updateAdmin(state);
        } catch (err) {
            console.log(err)
            throw err;
        }


    },

    userDeleteConfirm: async (req) => {
        console.log(CLASS_NAME.concat('userDeleteConfirm()'));

        let state = [req.body.m_no];

        try {
            return await memberDao.deleteUserByMno(state);
        } catch (err) {
            console.log(err);
            throw err;
        }
    },

    getSignUpTrend: async () => {
        console.log(CLASS_NAME.concat('getSignUpTrend()'));

        try {
            return await memberDao.selectMemberRegDate();
        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            throw err;
        }
    },
    getGenderAndAgeTrend: async () => {
        console.log(CLASS_NAME.concat('getGenderAndAgeTrend()'));

        try {
            return await memberDao.selectMemberAgeAndGender();
        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            throw err;
        }
    },
    passwordChangeConfirm: async (req) => {
        console.log(CLASS_NAME.concat('passwordChangeConfirm()'));

        let state = [bcrypt.hashSync(req.body.a_new_pw, 10), req.body.a_no];
        try {
             return await memberDao.updateAdminPassword(state);
        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            throw err;
        }
    },

    memberGradeChange: async (req) => {
        console.log(CLASS_NAME.concat('memberGradeChange()'));

        let state = [req.body.mg_no, req.body.m_no];

        try {
             return await memberDao.updateMemberGradeByMno(state);
        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            throw err;
        }
    },

    adminDeleteConfirm: async (req) => {
        console.log(CLASS_NAME.concat('adminDeleteConfirm()'));
        let state = [req.body.a_no];
        try {
             return await memberDao.deleteAdminByAno(state);
        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            throw err;
        }
    }
}

module.exports = memberService;