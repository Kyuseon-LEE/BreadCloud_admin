function deleteBtnClickHandle() {
    if (confirm('정말로 해당 직책을 삭제하시겠습니까?')) {
        let position_no = $('input[name="position_no"]').val();
        console.log('position_no ==>', position_no);
        axios.post('/member/position_delete_confirm', {position_no: position_no})
            .then(res => {
                let message = res.data.message;
                if (message === 'SUCCESS') {
                    alert('직책 삭제가 완료되었습니다.');
                    location.href = '/member/admin_position';
                } else {
                    alert('직책 삭제에 실패했습니다.');
                    location.href = '/member/admin_position';
                }

            })
            .catch(err => {
                alert('요청중 오류가 발생했습니다.');
                location.href = '/member/admin_position';
            });
    } else {
        alert('요청이 취소되었습니다.');
    }

}