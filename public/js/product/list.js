let currentPage = 1;
let totalPage;
let totalCount;
let filters = { category: null, sort: null };
const cache = {};

$(document).ready(function () {

    initEvents();
    getProdList(currentPage);

});

const initEvents = () => {


    $(document).on('click', '.page-number', function () {
        currentPage = $(this).data('page');
        getProdList(currentPage);
    });

    $(document).on('click', '#prev-page', function () {
        if (currentPage > 1) {
            currentPage--;
            getProdList(currentPage);
        }
    });

    $(document).on('click', '#next-page', function () {
        if (currentPage < totalPage) {
            currentPage++;
            getProdList(currentPage);
        }
    });

    $(document).on('click', '.b-modify', function () {
        let b_no = $(this).data('b_no');
        let b_name = $(this).data('b_name');

        if (confirm(`${b_name} 제품을 수정 하시겠습니까?`)) {
            location.href = `/product/update?b_no=${b_no}`;
        } else {
            alert('요청이 취소되었습니다.');
        }
    });

    $(document).on('click', '.b-delete', function () {
        let b_no = $(this).data('b_no');
        let b_name = $(this).data('b_name');

        if (confirm(`${b_name} 제품을 정말 삭제하시겠습니까?`)) {
            axios.post(`/product/delete`, {b_no: b_no})
                .then(res => {
                    if (res === 'SUCCESS') {
                        alert('성공적으로 삭제되었습니다.');
                        location.reload();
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


    $('.category-options .sort-option').on('click', async function (event) {
        event.preventDefault();

        // 선택된 카테고리 옵션에만 active 클래스 추가
        $('.category-options .sort-option').removeClass('active');
        $(this).addClass('active');

        // 카테고리 필터 설정 및 데이터 갱신
        const categoryValue = $(this).data('filter').split(":")[1];
        filters.category = categoryValue;
        currentPage = 1;
        await getProdList(currentPage);
    });



    $('.sort-options .sort-option').on('click', async function (event) {
        event.preventDefault();

        $('.sort-options .sort-option').removeClass('active');

        const sortGroup = $(this).closest('.sort-group');
        const ascOption = sortGroup.find('.asc');
        const descOption = sortGroup.find('.desc');

        if ($(this).hasClass('asc')) {
            ascOption.hide();
            descOption.show();
            ascOption.removeClass('active');
            descOption.addClass('active');
        } else {
            descOption.hide();
            ascOption.show();
            descOption.removeClass('active');
            ascOption.addClass('active');
        }

        const [key, value] = $(this).data('filter').split(":");
        filters.sort = { key, value };

        currentPage = 1;
        await getProdList(currentPage);
    });
}

const getProdList = async (page) => {
    const itemsPerPage = $('#items-per-page').val() || 10;
    const queryString = new URLSearchParams({
        currentPage: page,
        itemsPerPage: itemsPerPage,
        ...(filters.category ? { category: filters.category } : {}),
        ...(filters.sort ? { [filters.sort.key]: filters.sort.value } : {})
    }).toString();

    if (cache[page] && !Object.keys(filters).length) {
        appendList(cache[page]);
        return;
    }

    try {
        const result = await axios.get(`/product/get_products?${queryString}`);
        totalCount = result.data.totalCount;
        totalPage = Math.ceil(totalCount / itemsPerPage);

        let list = result.data.items;
        cache[page] = list;

        createPageNation(totalCount);
        appendList(list);
    } catch (error) {
        console.error("데이터를 가져오는 중 오류 발생:", error);
    }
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

const appendList = (list) => {
    let template = ``

    list.forEach((item) => {
        template +=  `
            <tr>
                <td><input type="checkbox"></td>
                <td data-b_no="${item.B_NO}">${item.B_NO}</td>
                <td><span class="b_name">${item.B_NAME}</span>
                    <img class="b_img" src="${item.B_IMG_NAME1}">
                </td>
                <td>${item.B_PRICE}원</td>
                <td>${new Date(item.B_REG_DATE).toLocaleString()}</td>
                <td>${new Date(item.B_MOD_DATE).toLocaleString()}</td>
                <td>${item.B_POINT}원</td>
                <td>
                ${item.BS_NO === 1 ? "정상" : item.BS_NO === 2 ? "품절" : item.BS_NO === 3 ? "숨김" : "알 수 없음"}
                </td>
                <td>0</td>
                <td>0</td>
                <td>${item.B_RANK}점</td>
                <td>${item.B_INVENTORY}개</td>
                <td class="b-modify" data-b_no="${item.B_NO}" data-b_name="${item.B_NAME}">
                    <a href="#none">수정</a>
                </td>
                <td class="b-delete" data-b_no="${item.B_NO}" data-b_name="${item.B_NAME}">
                    <a href="#none">삭제</a>
                </td>
            </tr>
        `;
    });

    $('table tbody').html(template);
}
