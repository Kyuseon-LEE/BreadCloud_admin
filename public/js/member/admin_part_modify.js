function deleteBtnClickHandle() {
    if (confirm('정말로 해당 부서를 삭제하시겠습니까?')) {
        let part_no = $('input[name="part_no"]').val();
        console.log('part_no ==>', part_no);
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

}