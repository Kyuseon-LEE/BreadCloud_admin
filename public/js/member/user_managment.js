let currentPage = 1;
let totalPage;
let totalCount;
let memberGradeData;
let cache = {};

$(document).ready(function(){
    initEvents();
    getUserList(currentPage);
    getGradeInfo()
});


const initEvents = () => {

    $(document).on('click', '.page-number', function () {
        currentPage = $(this).data('page');
        getUserList(currentPage);
    });

    $(document).on('click', '#prev-page', function () {
        if (currentPage > 1) {
            currentPage--;
            getUserList(currentPage);
        }
    });

    $(document).on('click', '#next-page', function () {
        if (currentPage < totalPage) {
            currentPage++;
            getUserList(currentPage);
        }
    });

    $(document).on('click', '.delete-btn',function () {
        let m_id = $(this).data('m_id');
        let m_no = $(this).data('m_no');
        if(confirm(`${m_id} 유저를 정말 탈퇴시키시겠습니까?`)) {
            axios.post(`/member/user_delete_confirm`, {m_no: m_no})
                .then(res => {
                    let message = res.data.message;
                    if (message === 'SUCCESS') {
                        alert('탈퇴처리가 완료되었습니다.');
                        cache[currentPage] = null;
                        getUserList(currentPage);
                    } else {
                        alert('요청중 오류가 발생했습니다.');
                    }
                })
                .catch(err => {
                    alert('요청중 오류가 발생했습니다.');
                });
        } else {
            alert('요청이 취소되었습니다.');
        }
    });

    $(document).on('change', '.grade', function () {
        if (confirm('유저 등급을 변경하시겠습니까?')) {
            let m_no = $(this).data('m_no');
            let mg_no = $(this).val();
            axios.post(`/member/user_grade_change`, {m_no: m_no, mg_no: mg_no})
                .then(res => {
                    let msg = res.data.message;
                    if (msg === 'SUCCESS') {
                        alert('정상적으로 처리되었습니다.');
                        cache[currentPage] = null;
                        getUserList(currentPage);
                    } else {
                        alert('요청중 오류가 발생했습니다.');
                    }
                })
                .catch(err => {
                    alert('오류가 발생했습니다.');
                })
        } else {
            alert('요청이 취소되었습니다.');
        }
    });
}

function getUserList(page) {
    if (cache[page]) {
        appendList(cache[page]);
        createPageNation(totalCount);
        return;
    }
    axios.post('/member/getUserList', {currentPage: page})
        .then(res => {
            console.log(res);
            totalCount = res.data.totalCount;
            list = res.data.userList;
            memberGradeData = res.data.memberGrade;
            cache[page] = list;
            appendList(list);
            createPageNation(totalCount);
        })
        .catch(err => {
            alert('요청중 오류가 발생했습니다.');
        });

}

const appendList = (list) => {
    let template = ``;

    list.forEach((item) => {
        const grade = memberGradeData.find(grade => grade.MG_NO === item.MG_NO);

        template += `
            <tr>
                <td>${item.M_NO}</td>
                <td>${item.M_ID}</td>
                <td>${item.M_NICKNAME}</td>
                <td>${item.M_MAIL}</td>
                <td>${item.M_PHONE}</td>
                <td>${new Date(item.M_REG_DATE).toLocaleString()}</td>
                <td>${new Date(item.M_MOD_DATE).toLocaleString()}</td>
                <td>
                    <select data-m_no=${item.M_NO} class="grade" name="mg_no">
                        <option value="1" ${item.MG_NO === 1 ? 'selected' : ''}>일반</option>
                        <option value="2" ${item.MG_NO === 2 ? 'selected' : ''}>브론즈</option>
                        <option value="3" ${item.MG_NO === 3 ? 'selected' : ''}>실버</option>
                        <option value="4" ${item.MG_NO === 4 ? 'selected' : ''}>골드</option>
                    </select>
                </td>
                <td class="delete-btn" data-m_no="${item.M_NO}" data-m_id="${item.M_ID}"><a href="#none">탈퇴</a> </td>
            </tr>
        `;
    });

    $('table tbody').html(template);
}

const createPageNation = (count) => {
    const pagesPerBlock = 10;
    const totalPage = Math.ceil(count / 10);
    const currentBlock = Math.ceil(currentPage / pagesPerBlock);
    const startPage = (currentBlock - 1) * pagesPerBlock + 1;
    const endPage = Math.min(startPage + pagesPerBlock - 1, totalPage);

    $('#pagination_wrap').empty();

    $('#pagination_wrap').append(`
        <button id="prev-page" ${currentPage === 1 ? 'disabled' : ''}>이전</button>
    `);

    if (startPage > 1) {
        $('#pagination_wrap').append(`
            <button class="page-number" data-page="1">1</button>
            <span>...</span>
        `);
    }

    for (let i = startPage; i <= endPage; i++) {
        $('#pagination_wrap').append(`
            <button class="page-number ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>
        `);
    }

    if (endPage < totalPage) {
        $('#pagination_wrap').append(`
            <span>...</span>
            <button class="page-number" data-page="${totalPage}">${totalPage}</button>
        `);
    }

    $('#pagination_wrap').append(`
        <button id="next-page" ${currentPage === totalPage ? 'disabled' : ''}>다음</button>
    `);
};