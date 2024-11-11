let currentPage = 1;
let totalPage;
let totalCount;
let memberGradeData;
const cache = {};

$(document).ready(function(){
    initEvents();
    getUserList(currentPage);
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
                <td>${grade ? grade.MG_NAME : "등급 없음"}</td>
            </tr>
        `;
    });

    $('table tbody').html(template);
}

const createPageNation = (count) => {
    const pagesPerBlock = 10;
    totalPage = Math.ceil(count / 10);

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
