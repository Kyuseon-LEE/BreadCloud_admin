const rowsPerPage = 10;
let totalPages = 0;
let metadata = {};

$(document).ready( async () => {
    console.log('DOCUMENT IS READY');
    await initEvents();

});


const initEvents = async () => {
    console.log('initEvents');
    await loadMetadata();

    // ADMIN PART CHANGE HANDLE
    $(document).on('change', '.part', function () {
        const a_id = $(this).closest('tr').find('td[data-a_id]').data('a_id');

        const prevValue = $(this).data('prev-value') || $(this).find('option[selected]').val();
        const prevText = $(this).data('prev-text') || $(this).find('option[selected]').text();

        const nextValue = $(this).val();
        const nextText = $(this).find('option:selected').text();

        if (confirm(`${a_id} 의 부서를 '${prevText}'에서 '${nextText}'로 변경하시겠습니까?`)) {
            console.log('a_id', a_id, 'nextValue', nextValue);
            $.post('/member/update_part', {a_id, a_part: nextValue})
                .then(res => {
                    if (res === 'SUCCESS') {
                        alert('부서 수정이 완료되었습니다');
                        location.reload();
                    }

                    else {
                        alert('요청중 서버에 오류가 발생했습니다');
                        location.reload();
                    }
                });
        } else {
            $(this).val(prevValue);
        }
    });

    // ADMIN POSITION CHANGE HANDLE
    $(document).on('change', '.position', function () {
        const a_id = $(this).closest('tr').find('td[data-a_id]').data('a_id');

        const prevValue = $(this).data('prev-value') || $(this).find('option[selected]').val();
        const prevText = $(this).data('prev-text') || $(this).find('option[selected]').text();

        const nextValue = $(this).val();
        const nextText = $(this).find('option:selected').text();

        if (confirm(`${a_id} 의 직책을 '${prevText}'에서 '${nextText}'로 변경하시겠습니까?`)) {
            $.post('/member/update_position', {a_id, a_position: nextValue})
                .then(res => {
                    if (res === 'SUCCESS') {
                        alert('직책 수정이 완료되었습니다');
                        location.reload();
                    }

                    else {
                        alert('요청중 서버에 오류가 발생했습니다');
                        location.reload();
                    }
                });
        } else {
            $(this).val(prevValue);
        }
    });

    // ADMIN STATUS CHANGE HANDLE
    $(document).on('change', '.status', function () {
        const a_id = $(this).closest('tr').find('td[data-a_id]').data('a_id');

        const prevValue = $(this).data('prev-value') || $(this).find('option[selected]').val();
        const prevText = $(this).data('prev-text') || $(this).find('option[selected]').text();

        const nextValue = $(this).val();
        const nextText = $(this).find('option:selected').text();

        if (confirm(`${a_id} 의 계정 권한을'${prevText}'에서 '${nextText}'로 변경하시겠습니까?`)) {
            $.post('/member/update_status', {a_id, as_no: nextValue})
                .then(res => {
                    if (res === 'SUCCESS') {
                        alert('권한 수정이 완료되었습니다');
                        location.reload();
                    }

                    else {
                        alert('요청중 서버에 오류가 발생했습니다');
                        location.reload();
                    }
                });
        } else {
            $(this).val(prevValue);
        }
    });

    $(document).on('click', '.delete-btn', function () {
        let a_id = $(this).data('a_id');
        let a_no = $(this).data('a_no');
        if (confirm(`${a_id} 유저를 정말 탈퇴시키시겠습니까?`)) {
            axios.post('/member/admin_delete', {a_no})
                .then(res => {
                    let msg = res.data.message;
                    if (msg === 'SUCCESS') {
                        alert('탈퇴 처리가 완료되었습니다.');
                        location.reload();
                    } else {
                        alert('요청중 오류가 발생했습니다.');
                        location.reload();
                    }
                })
                .catch(err => {
                    alert('요청중 오류가 발생했습니다.');
                    location.reload();
                });
        }
    })

}

const adminPartChangeHandler = () => {
    let value = $('.part').val();
    alert(`${value}`);
}

const loadMetadata = async () => {
    try {
        metadata = await $.get('/member/metadata');

        await getTotalAdminCount();
    } catch (err) {
        console.log('SERVER ERROR');
    }
}

const getTotalAdminCount = async () => {
    await $.get('/member/get_admin_count', (data) => {

        totalPages = Math.ceil(data.adminCount / rowsPerPage);
        console.log('totalPage =>', totalPages);

    });

    createPagination();
    await loadPageData(1);

}

const createPagination = () => {
    const paginationContainer = $('#pagination');
    paginationContainer.empty();

    for (let i = 1; i <= totalPages; i++) {
        const btn = $('<button>')
            .text(i)
            .on('click', () => loadPageData(i));

        paginationContainer.append(btn);
    }
}

const loadPageData = async (page) => {
    await $.get(`/member/management/${page}`, (data) => {
        renderTable(data);
    });
};

const renderTable = (data) => {
    const { adminData } = data;
    const { adminPartData, adminPositionData, adminStatus } = metadata.metadata;
    const tbody = $('#admin_tbody'); // 기존 데이터를 담는 `<tbody>` 선택

    tbody.empty(); // 기존 데이터 삭제

    // 행마다 데이터를 추가
    adminData.forEach(admin => {
        const row = $('<tr>');

        // 일반 데이터 셀 추가
        row.append(`<td data-a_no="${admin.A_NO}">${admin.A_NO}</td>`);
        row.append(`<td data-a_id="${admin.A_ID}">${admin.A_ID}</td>`);
        row.append(`<td>${admin.A_PHONE}</td>`);
        row.append(`<td>${admin.A_MAIL}</td>`);

        // 부서 선택 셀 생성
        const partSelect = $('<select class="part">');
        adminPartData.forEach(part => {
            const selected = part.PART_NO === admin.A_PART ? 'selected' : '';
            partSelect.append(`<option value="${part.PART_NO}" ${selected}>${part.PART_NAME}</option>`);
        });
        row.append($('<td>').append(partSelect));

        // 직책 선택 셀 생성
        const positionSelect = $('<select class="position">');
        adminPositionData.forEach(position => {
            const selected = position.POSITION_NO === admin.A_POSITION ? 'selected' : '';
            positionSelect.append(`<option value="${position.POSITION_NO}" ${selected}>${position.POSITION_NAME}</option>`);
        });
        row.append($('<td>').append(positionSelect));

        // 가입일과 수정일 추가
        row.append(`<td>${new Date(admin.A_REG_DATE).toLocaleString()}</td>`);
        row.append(`<td>${new Date(admin.A_MOD_DATE).toLocaleString()}</td>`);

        // 상태 선택 셀 생성
        const statusSelect = $('<select class="status">');
        adminStatus.forEach(status => {
            const selected = status.AS_NO === admin.AS_NO ? 'selected' : '';
            statusSelect.append(`<option value="${status.AS_NO}" ${selected}>${status.AS_NAME}</option>`);
        });
        row.append($('<td>').append(statusSelect));

        const deleteButton = $(`<button class="delete-btn" data-a_no="${admin.A_NO}" data-a_id="${admin.A_ID}">탈퇴</button>`);
        row.append($('<td>').append(deleteButton));
        // 테이블 행을 tbody에 추가
        tbody.append(row);
    });



};