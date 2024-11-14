$(document).ready(function(){

    $('.modify-btn').on('click', function () {
        let position_no = $(this).data('position_no');
        let position_name = $(this).data('position_name');

        if (confirm(`${position_name} 직책을 수정하시겠습니까?`)) {
                location.href = `/member/admin_position_modify/?position_no=${position_no};`

        } else {
            alert('요청이 취소되었습니다.');
        }
    });

    $('.delete-btn').on('click', async function(){
        let position_no = $(this).data('position_no');
        let position_name = $(this).data('position_name');

        if (confirm(`정말로 ${position_name} 직책을 삭제하시겠습니까?`)) {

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
    })


});

function addBtnClickHandle() {
    location.href = '/member/admin_position_add';
}