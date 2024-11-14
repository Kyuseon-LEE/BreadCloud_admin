$(document).ready(function(){

    $('.modify-btn').on('click', function () {
        let mg_no = $(this).data('mg_no');
        let mg_name = $(this).data('mg_name');

        if (confirm(`${mg_name} 등급을 수정하시겠습니까?`)) {
            location.href = `/member/grade_modify/?mg_no=${mg_no};`

        } else {
            alert('요청이 취소되었습니다.');
        }
    });

    $('.delete-btn').on('click', async function(){

        let mg_no = $(this).data('mg_no');
        let mg_name = $(this).data('mg_name');
        if (confirm(`${mg_name} 등급을 정말 삭제하시겠습니까?`)) {

            let response = await axios.post('/member/grade_delete', {mg_no: mg_no});
            let message = response.data.message;
            if (message === 'SUCCESS') {
                alert('삭제에 성공했습니다.');
                location.href = '/member/grade_list';
            } else {
                alert('삭제중 오류가 발생했습니다.');
                location.href = '/member/grade_list';
            }

        } else {
            alert('요청이 취소되었습니다.');
        }

    });
});

function addBtnClickHandle() {
    location.href = '/member/grade_add';
}