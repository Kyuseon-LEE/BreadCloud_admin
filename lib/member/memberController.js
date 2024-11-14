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
            res.render('member/signup_fail');

        } else if (result === statusConfig.EXIST_ID) {
            res.render('member/signup_fail');

        } else if (result === statusConfig.JOIN_SUCCESS) {
            res.render('member/signup_success');

        } else {
            res.render('member/signup_fail')
        }
    },

    login: (req, res) => {
        console.log(CLASS_NAME.concat('login()'));

        res.render('member/login');
    },

    logout: (req, res, next) => {
        console.log(CLASS_NAME.concat('logout()'));

        req.logout((err) => {
            if (err) {
                return next(err);
            }

            req.session.destroy((err) => {
                if (err) {
                    return next(err);
                }
                res.redirect('/');
            });
        });

    },
    adminManagement: async (req, res) => {
        console.log(CLASS_NAME.concat('management'));
        res.render('member/admin_management');
    },

    getAdminCount: async (req, res) => {
        console.log(CLASS_NAME.concat('getAdminCount()'));

        let adminCount = await memberService.getAdminCount();
        if (adminCount === statusConfig.DB_ERROR)
            res.render('error/error');

        else
            res.json({ adminCount });

    },

    managementPage: async (req, res) => {
        console.log(CLASS_NAME.concat('managementPage'));

        let data = await memberService.managementPage(req);

        res.json(data);

    },

    getMetadata: async (req, res) => {
        console.log(CLASS_NAME.concat('getMetaData()'));

        let metadata = await memberService.getMetadata();
        if (metadata === statusConfig.DB_ERROR)
            res.json({message: 'error'});
        else
            res.json({ metadata });

    },

    updatePart: async (req, res) => {
        console.log(CLASS_NAME.concat('updatePart'));

        let result = await memberService.updatePart(req);
        if (result > 0)
            res.send('SUCCESS');

        else
            res.send('DB_ERROR');

    },
    updatePosition: async (req, res) => {
        console.log(CLASS_NAME.concat('updatePosition'));

        let result = await memberService.updatePosition(req);
        if (result > 0)
            res.send('SUCCESS');

        else
            res.send('DB_ERROR');

    },
    updateStatus: async (req, res) => {
        console.log(CLASS_NAME.concat('updateStatus'));

        let result = await memberService.updateStatus(req);
        if (result > 0)
            res.send('SUCCESS');

        else
            res.send('DB_ERROR');

    },

    gradeList: (req, res) => {
        console.log(CLASS_NAME.concat('grade()'));

        memberService.getMemberGradeList()
            .then(result => {
                res.render('member/grade_list', {grades: result});

            })
            .catch(err => {
                res.render('error/error');

            });
    },

    gradeAddPage: (req, res) => {
        console.log(CLASS_NAME.concat('gradeAddConfirm()'));

        res.render('member/grade_add');

    },

    gradeAddConfirm: (req, res) => {
        console.log(CLASS_NAME.concat('gradeAddConfirm()'));

        memberService.gradeAddConfirm(req)
            .then(result => {
                res.render('member/grade_add_success');

            })
            .catch(err => {
                res.render('member/grade_add_fail');

            });
    },

    gradeModifyPage: (req, res) => {
        console.log(CLASS_NAME.concat('gradeModifyPage()'));

        memberService.getGradeData(req)
            .then(result => {
                res.render('member/grade_modify', {grade: result});

            })
            .catch(err => {
                res.render('error/error');

            });
    },

    gradeModifyConfirm: (req, res) => {
        console.log(CLASS_NAME.concat('gradeModifyConfirm()'));

        memberService.gradeModifyConfirm(req)
            .then(result => {
                res.render('member/grade_modify_success');

            })
            .catch(err => {
                res.render('member/grade_modify_fail');

            });
    },

    gradeDeleteConfirm: (req, res) => {
        console.log(CLASS_NAME.concat('gradeDeleteConfirm()'));

         memberService.gradeDeleteConfirm(req)
            .then(result => {
                res.json({message: 'SUCCESS'});

            })
            .catch(err => {
                res.json({message: 'FAIL'});
            });
    },

    userManagement: (req, res) => {
        console.log(CLASS_NAME.concat('userManagement()'));

        res.render('member/user_management');


    },

    getUserList: (req, res) => {
        console.log(CLASS_NAME.concat('getUserList()'));

        memberService.getAllUserList(req)
            .then(result => {
                if (result)
                    res.json(result);

                else
                    res.json({message: 'ERROR'});

            })
            .catch(err => {
                res.json({message: 'ERROR'});
            });
    },

    gradeStatus: (req, res) => {
        console.log(CLASS_NAME.concat('gradeStatus()'));

        res.render('member/grade_status');
    },

    getGradeStatus: (req, res) => {
        console.log(CLASS_NAME.concat('getGradeStatus()'));

        memberService.getGradeStatus(req)
            .then(result => {
                console.log(result);
                res.json(result);
            })
            .catch(err => {

                res.json({message: 'ERROR'});
            });
    },

    adminPart: (req, res) => {
        console.log(CLASS_NAME.concat('adminPart()'));

        memberService.getAdminPartInfo()
            .then(result => {
                console.log(result);
                res.render('member/admin_part', {result: result});
            })
            .catch(err => {
                console.log(err);
                res.render('error/error');
            });
    },
    adminPartAdd: (req, res) => {
        console.log(CLASS_NAME.concat('partAdd()'));
        res.render('member/admin_part_add');
    },
    adminPartAddConfirm: (req, res) => {
        console.log(CLASS_NAME.concat('adminPartAddConfirm()'));

        memberService.adminPartAddConfirm(req)
            .then(result => {
                if (result > 0)
                    res.render('member/part_add_success');
                else
                    res.render('member/part_add_fail');
            })
            .catch(err => {
                res.render('member/part_add_fail');
            });
    },
    adminPartModify: (req, res) => {
        console.log(CLASS_NAME.concat('partModify()'));

        memberService.getAdminPart(req)
            .then(result => {
                console.log(result);
                res.render('member/admin_part_modify', result);
            })
            .catch(err => {
                res.render('error/error');
            });

    },
    adminPartModifyConfirm: (req, res) => {
        console.log(CLASS_NAME.concat('adminPartModifyConfirm()'));

        memberService.adminPartModifyConfirm(req)
            .then(result => {
                if (result > 0)
                    res.render('member/part_modify_success');
                else
                    res.render('member/part_modify_fail');
            })
            .catch(err => {
                console.log(err);
                res.render('member/part_modify_fail');
            });
    },
    adminPartDeleteConfirm: (req, res) => {
        console.log(CLASS_NAME.concat('adminPartDeleteConfirm()'));
        memberService.adminPartDeleteConfirm(req)
            .then(result => {
                if (result > 0)
                    res.json({message: 'SUCCESS'})
                else
                    res.json({message: 'FAIL'});
            })
            .catch(err => {
                console.log(err);
                res.json({message: 'FAIL'});
            })
    },
    adminPosition: (req, res) => {
        console.log(CLASS_NAME.concat('adminPosition()'));

        memberService.getPositionInfo()
            .then(position => {
                console.log(position);
                res.render('member/admin_position', {position});
            })
            .catch(err => {
                console.log(err);
                res.render('error/error');
            });
    },

    adminPositionAdd: (req, res) => {
        console.log(CLASS_NAME.concat('adminPositionAdd()'));
        res.render('member/admin_position_add');
    },

    adminPositionAddConfirm: (req, res) => {
        console.log(CLASS_NAME.concat('adminPositionAddConfirm()'));

        memberService.adminPositionAddConfirm(req)
            .then(result => {
                if (result > 0)
                    res.render('member/position_add_success');
                else
                    res.render('member/position_add_fail');
            })
            .catch(err => {
                res.render('member/position_add_fail');
            });
    },
    adminPositionModify: (req, res) => {
        console.log(CLASS_NAME.concat('adminPositionModify()'));

        memberService.getAdminPosition(req)
            .then(result => {
                console.log(result);
                res.render('member/admin_position_modify', result);
            })
            .catch(err => {
                res.render('error/error');
            });
    },
    adminPositionModifyConfirm: (req, res) => {
        console.log(CLASS_NAME.concat('adminPositionModifyConfirm()'));

        memberService.adminPositionModifyConfirm(req)
            .then(result => {
                if (result > 0)
                    res.render('member/position_modify_success');
                else
                    res.render('member/position_modify_fail');
            })
            .catch(err => {
                console.log(err);
                res.render('member/position_modify_fail');
            });
    },

    adminPositionDeleteConfirm: (req, res) => {
        console.log(CLASS_NAME.concat('adminPositionDeleteConfirm()'));
        memberService.adminPositionDeleteConfirm(req)
            .then(result => {
                if (result > 0)
                    res.json({message: 'SUCCESS'})
                else
                    res.json({message: 'FAIL'});
            })
            .catch(err => {
                console.log(err);
                res.json({message: 'FAIL'});
            });
    },

    passwordCheckPage: (req, res) => {
        console.log(CLASS_NAME.concat('passwordCheckPage'));

        res.render('member/password_check');

    },
    passwordCheckConfirm: async (req, res) => {
        console.log(CLASS_NAME.concat('passwordCheckConfirm()'));

        let result = await memberService.adminPasswordCheck(req)
        if (result > 0) {
            let selectData = await memberService.getPartAndPositionData();
            res.render('member/modify', {selectData: selectData});
        } else {
            res.render('member/password_miss_match');
        }
    },
    modifyConfirm: (req, res) => {
        console.log(CLASS_NAME.concat('modifyConfirm()'));

        memberService.modifyConfirm(req)
            .then(result => {
                res.render('member/modify_success');
            })
            .catch(err => {
                console.log(err);
                res.render('member/modify_fail');
            });
    },

    userDeleteConfirm: (req, res) => {
        console.log(CLASS_NAME.concat('userDeleteConfirm()'));

        memberService.userDeleteConfirm(req)
            .then(result => {
                if (result > 0)
                    res.json({message:'SUCCESS'})
                else
                    res.json({message: 'FAIL'});

            })
            .catch(err => {
                console.log(err);
                res.json({message: 'DB_ERROR'});
            });
    },

    userStatistics: (req, res) => {
        console.log(CLASS_NAME.concat('userStatistics()'));

        res.render('member/statistics');
    },

    getSignUpTrend: (req, res) => {
        console.log(CLASS_NAME.concat('getSignUpTrend'));

        memberService.getSignUpTrend()
            .then(result => {
                if (result !== null)
                    res.json(result);
                else
                    res.json({message: 'ERROR'});
            })
            .catch(err => {
                res.json({message: 'DB_ERROR'});
            });
    },

    getGenderAndAgeTrend: (req, res) => {
        console.log(CLASS_NAME.concat('getGenderAndAgeTrend'));

        memberService.getGenderAndAgeTrend()
            .then(result => {
                if (result !== null)
                    res.json(result);
                else
                    res.json({message: 'ERROR'});
            })
            .catch(err => {
                res.json({message: 'DB_ERROR'});
            });
    },

    passwordChangePage: (req, res) => {
        console.log(CLASS_NAME.concat('passwordChangePage()'));

        res.render('member/password_change');
    },

    passwordChangeConfirm: (req, res, next) => {
        console.log(CLASS_NAME.concat('passwordChangeConfirm()'));

        memberService.passwordChangeConfirm(req)
            .then(result => {
                if (result > 0) {
                    req.session.destroy((err) => {
                        if (err) {
                            return next(err);
                        }
                        res.render('member/password_change_success');
                    });
                }
                else
                    res.render('member/password_change_fail');
            })
            .catch(err => {
                console.log(err);
                res.render('member/password_change_fail');
            });
    },
    memberGradeChange: (req, res) => {
        console.log(CLASS_NAME.concat('memberGradeChange()'));

        memberService.memberGradeChange(req)
            .then(result => {
                if (result > 0) {
                    res.json({message: 'SUCCESS'});
                } else {
                    res.json({message: 'FAIL'});
                }
            })
            .catch(err => {
                console.log(err);
                res.json({message: 'DB_ERROR'});
            });
    },

    adminDeleteConfirm: (req, res) => {
        console.log(CLASS_NAME.concat('adminDeleteConfirm()'));

        memberService.adminDeleteConfirm(req)
            .then(result => {
                if (result > 0) {
                    res.json({message: 'SUCCESS'});
                } else {
                    res.json({message: 'FAIL'});
                }
            })
            .catch(err => {
                res.json({message: 'DB_ERROR'});
            });
    }

}

module.exports = memberController;