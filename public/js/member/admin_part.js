$(document).ready(function(){

    $('.modify-btn').on('click', function () {
        let part_no = $(this).data('part_no');
        let part_name = $(this).data('part_name');

        if (confirm(`${part_name} 부서를 수정하시겠습니까?`)) {
                location.href = `/member/admin_part_modify/?part_no=${part_no};`

        } else {
            alert('요청이 취소되었습니다.');
        }
    });

    $('.delete-btn').on('click', function () {
        let part_no = $(this).data('part_no');
        let part_name = $(this).data('part_name');

        if (confirm(`정말로 ${part_name} 부서를 삭제하시겠습니까?`)) {

            axios.post('/member/part_delete_confirm', {part_no: part_no})
                .then(res => {
                    let message = res.data.message;
                    if (message === 'SUCCESS') {
                        alert('부서 삭제가 완료되었습니다.');
                        location.href = '/member/admin_part';
                    } else {
                        alert('부서 삭제에 실패했습니다.');
                        location.href = '/member/admin_part';
                    }

                })
                .catch(err => {
                    alert('요청중 오류가 발생했습니다.');
                    location.href = '/member/admin_part';
                });
        } else {
            alert('요청이 취소되었습니다.');
        }
    });


});

function addBtnClickHandle() {
    location.href = '/member/admin_part_add';
}
