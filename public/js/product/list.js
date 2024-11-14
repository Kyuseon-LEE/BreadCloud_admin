let currentPage = 1;
let totalPage;
let totalCount;
let filters = { category: null, sort: null };
let cache = {};
let currentStatus = 'all';
let normalCount, soldOutCount, hiddenCount;


$(document).ready(async function () {

    initEvents();
    await getProdList(currentPage);
    getProdStatus();

});

const initEvents = () => {


    $(document).on('click', '.page-number', function () {
        currentPage = $(this).data('page');
        fetchProducts(currentPage);
    });

    $(document).on('click', '#prev-page', function () {
        if (currentPage > 1) {
            currentPage--;
            fetchProducts(currentPage);
        }
    });

    $(document).on('click', '#next-page', function () {
        if (currentPage < totalPage) {
            currentPage++;
            fetchProducts(currentPage);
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
                    let message = res.data.message;
                    if (message === 'SUCCESS') {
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
    $('.allProdDiv').addClass('active');

    $('.allProdDiv').on('click', async function () {
        currentStatus = 'all';
        currentPage = 1;
        await getProdList(currentPage);
        $('#pagination_wrap').show();
        $('.allProdDiv, .normalProdDiv, .soldOutProdDiv, .hiddenProdDiv').removeClass('active');
        $(this).addClass('active');
    });

    $('.normalProdDiv').on('click', async function () {
        currentStatus = 'normal';
        currentPage = 1;
        $('.allProdDiv, .normalProdDiv, .soldOutProdDiv, .hiddenProdDiv').removeClass('active');
        $(this).addClass('active');
        await getStatusProdList(currentPage);
        $('#pagination_wrap').show();
    });

    $('.soldOutProdDiv').on('click', async function () {
        currentStatus = 'soldOut';
        currentPage = 1;
        $('.allProdDiv, .normalProdDiv, .soldOutProdDiv, .hiddenProdDiv').removeClass('active');
        $(this).addClass('active');
        await getStatusProdList(currentPage);
        $('#pagination_wrap').show();
    });

    $('.hiddenProdDiv').on('click', async function () {
        currentStatus = 'hidden';
        currentPage = 1;
        $('.allProdDiv, .normalProdDiv, .soldOutProdDiv, .hiddenProdDiv').removeClass('active');
        $(this).addClass('active');
        await getStatusProdList(currentPage);
        $('#pagination_wrap').show();
    });

    // 검색 핸들
    let searchTimeout;
    $('input[name="search"]').on('input', function (e) {
        clearTimeout(searchTimeout);

        const query = e.target.value.trim();

        if (!query) {
            $('#search_item').empty();
            $('#search_list').hide();
            return;
        }

        searchTimeout = setTimeout(() => {
            axios.get(`/product/product_search?query=${encodeURIComponent(query)}`)
                .then(res => {
                    if (res !== undefined && res.data.length > 0) {
                        $('#search_item').empty();

                        res.data.forEach(item => {
                            $('#search_item').append(`<li data-b_no="${item.B_NO}">${item.B_NAME}</li>`);
                        });

                        $('#search_list').show();
                    } else {
                        $('#search_item').empty();
                        $('#search_list').hide();
                    }
                })
                .catch(err => {
                    console.log(err);
                    alert('데이터를 가져오는 중 오류가 발생했습니다.');
                    $('#search_list').hide();
                });
        }, 300);
    });

    $('#search_item').on('click', 'li', function () {
        const b_no = $(this).data('b_no'); // 클릭한 아이템의 ID 가져오기

        axios.get(`/product/get_product?b_no=${encodeURIComponent(b_no)}`)
            .then(response => {
                let list = response.data;

                if (!Array.isArray(list)) {
                    list = [list];
                }

                appendList(list);

                $('#search_item').empty();
                $('#search_list').hide();
                $('#pagination_wrap').hide();
            })
            .catch(error => {
                console.log(error);
                alert('아이템 상세 정보를 가져오는 중 오류가 발생했습니다.');
            });
    });
    $('input[name="search"]').on('keydown', function (event) {
        if (event.key === 'Enter' || event.keyCode === 13) {
            event.preventDefault();
            $('.searchBtn').click();
        }
    });

    $('.searchBtn').on('click', function () {
        let b_name = $('input[name="search"]').val();
        if (b_name.length < 2) {
            alert('검색어를 2자이상 입력해주세요');
        }
        axios.post('/product/getProdByProdName', {b_name})
            .then(res => {
                let item = res.data;

                appendList(item);

                $('#search_item').empty();
                $('#search_list').hide();
                $('#pagination_wrap').hide();
            })
            .catch(err => {
                alert('요청중 오류가 발생했습니다.');
            })

    });

    $('.searchReset').on('click', function () {
        $('input[name="search"]').val('');
    })

    $('.category-options .sort-option').on('click', async function (event) {
        event.preventDefault();

        $('.category-options .sort-option').removeClass('active');
        $(this).addClass('active');

        const categoryValue = $(this).data('filter').split(":")[1];
        filters.category = categoryValue;
        currentPage = 1;
        cache = {};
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
        if (currentStatus === 'all') {
            await getProdList(currentPage);
        } else {
            await getStatusProdList(currentPage);
        }
    });

    $('#items-per-page').on('change', async function () {
        await getProdList(currentPage);
    });

    $('.filter-reset').on('click', async function () {
        currentPage = 1;
        $('#items-per-page').val(10);
        $('.sort-options .sort-option').removeClass('active');
        $('.category-options .sort-option').removeClass('active');
        $('.sort-options .sort-group').each(function () {
            $(this).find('.asc').show();
            $(this).find('.desc').hide();
        });
        filters.category = null;
        filters.sort = null;

        await getProdList(currentPage);
    });

    $('#export-to-excel').on('click', function () {

        const tableClone = $('table').clone();

        tableClone.find('thead tr').each(function () {
            $(this).find('th:last-child').remove();
            $(this).find('th:last-child').remove();
        });

        tableClone.find('tbody tr').each(function () {
            $(this).find('td:last-child').remove();
            $(this).find('td:last-child').remove();
        });

        const worksheet = XLSX.utils.table_to_sheet(tableClone.get(0));

        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, '상품 리스트');

        XLSX.writeFile(workbook, 'products_list.xlsx');
    });

    $('#json-to-excel').on('click', async function () {
        try {
            const result = await axios.get('/product/getAllProducts');
            const data = result.data;
            console.log(data)
            if (!result.data || result.data.length === 0) {
                alert('내보낼 데이터가 없습니다.');
                return;
            }
            const transformedData = data.map(item => ({
                "상품 번호": item.B_NO,
                "상품 이름": item.B_NAME,
                "가격": item.B_PRICE,
                "카테고리": item.B_CATEGORY,
                "알레르기 정보": item.AL_NO,
                "상품 상태": item.BS_NO,
                "상품 등록일": item.B_REG_DATE,
                "상품 수정일": item.B_MOD_DATE,
                "적립금": item.B_POINT,
                "총 판매 수량": item.B_TOTAL_SALES_QUANTITY,
                "재고 수량": item.B_INVENTORY,
                "중량": item.B_WEIGHT,
                "원산지": item.B_ORIGIN,
                "1인 구매 제한개수": item.B_LIMIT_SALES_COUNT
            }));
            const worksheet = XLSX.utils.json_to_sheet(transformedData);

            const workbook = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(workbook, worksheet, 'Products');

            XLSX.writeFile(workbook, 'products_list.xlsx');

        } catch (error) {
            console.error("전체 데이터를 가져오는 중 오류 발생:", error);
            alert('엑셀 파일을 생성하는 중 오류가 발생했습니다.');
        }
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

const getStatusProdList = async (page) => {
    const itemsPerPage = $('#items-per-page').val() || 10;
    const queryString = new URLSearchParams({
        currentPage: page,
        itemsPerPage: itemsPerPage,
        ...(filters.category ? { category: filters.category } : {}),
        ...(filters.sort ? { [filters.sort.key]: filters.sort.value } : {})
    }).toString();

    let url;
    switch (currentStatus) {
        case 'normal':
            url = `/product/getProdListByStatus?bs_no=1&${queryString}`;
            break;
        case 'soldOut':
            url = `/product/getProdListByStatus?bs_no=2&${queryString}`;
            break;
        case 'hidden':
            url = `/product/getProdListByStatus?bs_no=3&${queryString}`;
            break;
    }

    try {
        const result = await axios.get(url);
        if (currentStatus === 'normal') {
            totalCount = normalCount;

        } else if (currentStatus === 'soldOut') {
            totalCount = soldOutCount;

        } else if (currentStatus === 'soldOut') {
            totalCount = hiddenCount;

        }
        totalPage = Math.ceil(totalCount / itemsPerPage);

        let list = result.data.list;
        cache[page] = list;

        createPageNation(totalCount);
        appendList(list);
    } catch (error) {
        console.error("데이터를 가져오는 중 오류 발생:", error);
    }
}

const appendList = (list) => {
    let template = ``

    list.forEach((item) => {
        template +=  `
            <tr>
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
                <td>${item.B_TOTAL_SALES_QUANTITY}개</td>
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

const getProdStatus = () => {
    axios.get('/product/getProdStatus')
        .then(res => {
            console.log('res ==>', res);
            normalCount = res.data.normalCount;
            soldOutCount = res.data.soldOutCount;
            hiddenCount = res.data.hiddenCount;
            console.log(normalCount, soldOutCount, hiddenCount);
            renderProdStatusCount(normalCount, soldOutCount, hiddenCount);

        })
        .catch(err => {
            alert('요청중 오류가 발생했습니다.');
        });

}

const renderProdStatusCount = (normal, soldOut, hidden) => {

    $('.normalCount').text(`(${normal ?? 0})`);
    $('.soldOutCount').text(`(${soldOut ?? 0})`);
    $('.hiddenCount').text(`(${hidden ?? 0})`);
    $('.allCount').text(`(${totalCount ?? 0})`);
}

const fetchProducts = (page) => {
    if (currentStatus === 'all') {
        getProdList(page);
    } else {
        getStatusProdList(page);
    }
};
