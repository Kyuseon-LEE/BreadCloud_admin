$(document).ready(function(){

    $('tbody').on('click', 'tr', function () {
        let mg_no = $(this).data('mg_no');
        let mg_name = $(this).data('mg_name');

        if (confirm(`${mg_name} 등급을 수정하시겠습니까?`)) {
            location.href = `/member/grade_modify/?mg_no=${mg_no};`

        } else {
            alert('요청이 취소되었습니다.');
        }
    });
});

function addBtnClickHandle() {
    location.href = '/member/grade_add';
}