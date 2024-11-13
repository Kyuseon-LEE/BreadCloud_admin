$(document).ready(function(){

    $('tbody').on('click', 'tr', function () {
        let position_no = $(this).data('position_no');
        let position_name = $(this).data('position_name');

        if (confirm(`${position_name} 직책을 수정하시겠습니까?`)) {
                location.href = `/member/admin_position_modify/?position_no=${position_no};`

        } else {
            alert('요청이 취소되었습니다.');
        }
    });


});

function addBtnClickHandle() {
    location.href = '/member/admin_position_add';
}