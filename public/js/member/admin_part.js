$(document).ready(function(){

    $('tbody').on('click', 'tr', function () {
        let part_no = $(this).data('part_no');
        let part_name = $(this).data('part_name');

        if (confirm(`${part_name} 부서를 수정하시겠습니까?`)) {
                location.href = `/member/admin_part_modify/?part_no=${part_no};`

        } else {
            alert('요청이 취소되었습니다.');
        }
    });


});

function addBtnClickHandle() {
    location.href = '/member/admin_part_add';
}