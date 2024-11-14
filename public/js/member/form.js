function signupForm() {
    console.log('signupForm');

    let form = $('form[name="admin_signup_form"]');

    if (form.find('[name="a_id"]').val() === '') {
        alert('아이디를 입력해주세요.');
        form.find('[name="a_id"]').focus();

    } else if (form.find('[name="a_pw"]').val() === '') {
        alert('비밀번호를 입력해주세요.');
        form.find('[name="a_pw"]').focus();

    } else if (form.find('[name="a_pw_again"]').val() === '') {
        alert('비밀번호를 한번 더 입력해주세요.');
        form.find('[name="a_pw_again"]').focus();

    } else if (form.find('[name="a_pw"]').val() !== form.find('[name="a_pw_again"]').val()) {
        alert('비밀번호가 일치하지 않습니다.');
        form.find('[name="a_pw"]').val('');
        form.find('[name="a_pw_again"]').val('');
        form.find('[name="a_pw"]').focus();

    } else if (form.find('[name="a_phone"]').val() === '') {
        alert('연락처를 입력해주세요.')
        form.find('[name="a_phone"]').focus();

    } else if (form.find('[name="a_mail"]').val() === '') {
        alert('메일을 입력해주세요.')
        form.find('[name="a_mail"]').focus();

    } else if (form.find('[name="a_part"]').val() === '') {
        alert('부서를 선택해주세요.');
        form.find('[name="a_part"]').focus();

    } else if (form.find('[name="a_position"]').val() === '') {
        alert('직책을 입력해주세요.');
        form.find('[name="a_position"]').focus();
    } else {
        form.submit();
    }

}

function modifyForm() {
    console.log('modifyForm');

    let form = $('form[name="admin_modify_form"]');

    if (form.find('[name="a_phone"]').val() === '') {
        alert('연락처를 입력해주세요.')
        form.find('[name="a_phone"]').focus();

    } else if (form.find('[name="a_mail"]').val() === '') {
        alert('메일을 입력해주세요.')
        form.find('[name="a_mail"]').focus();

    } else if (form.find('[name="a_part"]').val() === '') {
        alert('부서를 선택해주세요.');
        form.find('[name="a_part"]').focus();

    } else if (form.find('[name="a_position"]').val() === '') {
        alert('직책을 입력해주세요.');
        form.find('[name="a_position"]').focus();
    } else {
        form.submit();
    }

}

function loginForm() {
    let form = $('form[name="admin_login_form"]');
    if (form.find('[name="a_id]').val() === '') {
        alert('아이디를 입력해주세요.');
    } else if (form.find('[name="a_pw"]').val() === '') {
        alert('비밀번호를 입력해주세요.');
    }
    form.submit();
}

function passwordCheck() {
    let form = $('form[name="admin_password_check_form"]');
    if (form.find('[name="a_pw]').val() === '') {
        alert('비밀번호를 입력해주세요.');
    } else {
        form.submit();
    }
}

function passwordChangeForm() {
    let form = $('form[name="password_change_form"]');
    if (form.find('[name="a_new_pw"]').val() === '') {
        alert('비밀번호를 입력해주세요.');

    } else if(form.find('[name="a_new_pw_again"]').val() === '') {
        alert('비밀번호를 한번 더 입력해주세요.');

    } else if(form.find('[name="a_new_pw"]').val() !== form.find('[name="a_new_pw_again"]').val()) {
        alert('입력한 비밀번호가 일치하지 않습니다.');
        form.find('[name="a_new_pw"]').val('');
        form.find('[name="a_new_pw_again"]').val('');
        form.find('[name="a_new_pw"]').focus();
    } else {
        form.submit();
    }
}

function passwordChangeBtn() {
    if (confirm('비밀번호를 변경하시겠습니까?')) {
        location.href = '/member/password_change';
    } else {
        alert('요청이 취소되었습니다.');
    }
}