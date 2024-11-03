let filters = {};
let currentPage = 1;


$(document).ready(async function () {
    console.log('document is ready');

    const itemsPerPage = $('#items-per-page').val();
    await getDefaultData(currentPage, itemsPerPage);

    await initEvents()

});

const initEvents = async () => {


    // 페이지네이션 버튼 클릭 핸들러
    $('#prev-page').on('click', async function() {
        if (currentPage > 1) {
            currentPage--;
            const itemsPerPage = $('#items-per-page').val();
            await getDefaultData(currentPage, itemsPerPage);
        }
    });

    $('#next-page').on('click', async function() {
        const itemsPerPage = $('#items-per-page').val();
        const totalPages = await getBreadListCount(); // 총 페이지 수 가져오기
        if (currentPage < totalPages) {
            currentPage++;
            await getDefaultData(currentPage, itemsPerPage);
        }
    });

    // 정렬옵션 클릭 핸들
    $('.sort-option').on('click', async function (e) {
        e.preventDefault();

        $(this).closest('.dropdown-content').find('.sort-option').removeClass('active');
        $(this).addClass('active');

        // 클릭된 필터를 저장
        const [key, value] = $(this).data('filter').split(":");

        // 현재 필터를 업데이트
        filters[key] = value;

        // 페이지 번호를 초기화 (기본적으로 첫 페이지로 설정)
        currentPage = 1;

        // 쿼리 문자열 생성
        const itemsPerPage = $('#items-per-page').val();
        const queryString = new URLSearchParams({
            ...filters,
            itemsPerPage: itemsPerPage,
            page: currentPage
        }).toString();

        try {
            const response = await axios.get(`/product/sorted_list?${queryString}`);
            const { items, totalPages } = response.data;
            if (items !== 'DB_ERROR') {
                updateTable(items);
                renderPagination(totalPages);
            } else {
                alert('데이터를 불러오는 중 오류가 발생했습니다.');
            }
        } catch (error) {
            console.error("Error fetching sorted data:", error);
        }
    });

    // 검색 핸들
    $('input[name="search"]').on('input', function (e) {
        let query = e.target.value;

        if (!query) {
            // 검색어가 없으면 검색 결과 숨김 및 기존 결과 지우기
            $('#search_item').empty();
            $('#search_list').hide();
            return;
        }

        axios.get(`/product/product_search?query=${encodeURIComponent(query)}`)
            .then(res => {
                console.log(res);
                if (res !== undefined && res.data.length > 0) {

                    // 기존 검색 결과 지우기
                    $('#search_item').empty();

                    // B_NAME 목록에 표시
                    res.data.forEach(item => {
                        $('#search_item').append(`<li>${item.B_NAME}</li>`);
                    });

                    // 검색 결과가 있으면 #search_list 표시
                    $('#search_list').show();

                } else {
                    // 결과값이 없으면 리스트를 비우고 숨김
                    $('#search_item').empty();
                    $('#search_list').hide();
                }
            })
            .catch(err => {
                console.log(err);
                alert('데이터를 가져오는중 오류가 발생했습니다.');
                $('#search_list').hide();
            });
    });

    // 상품 수정 핸들
    $('.b-modify').on('click', async function (e) {
        let b_no = $(this).data('b_no');
        let b_name = $(this).data('b_name');
        if (confirm(`${b_name} 상품을 수정하시겠습니까?`)) {
            location.href = `/product/update?b_no=${b_no}`;

        } else {
            alert('요청이 취소되었습니다.');
        }
    })

}

const getBreadListCount = async () => {
    console.log('getBreadListCount()');
    try {
        const res = axios.get(`/product/bread_list_count`);
        let data = res.data;
        console.log('BreadListCount =>', data);
    } catch (err) {
        console.log(err);
        alert('오류가 발생했습니다.');
    }
}

async function getDefaultData(page, itemsPerPage) {
    const queryString = new URLSearchParams({
        ...filters,
        page: page,
        itemsPerPage: itemsPerPage
    }).toString();

    try {
        const response = await axios.get(`/product/sorted_list?${queryString}`);
        const data = response.data;
        console.log('data ==>', data)
        if (data !== 'DB_ERROR') {
            updateTable(data.items);
            renderPagination(data.totalPages);
        } else {
            alert('데이터를 불러오는 중 오류가 발생했습니다.');
        }
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

// 페이지네이션에 페이지 번호 렌더링
function renderPagination(totalPages) {
    const pageNumbers = $('#page-numbers');
    pageNumbers.empty();

    for (let i = 1; i <= totalPages; i++) {
        const pageButton = $('<span>')
            .text(i)
            .addClass('page-number')
            .on('click', async function () {
                currentPage = i;
                await getDefaultData(currentPage, $('#items-per-page').val());
            });

        if (i === currentPage) {
            pageButton.addClass('active');
        }

        pageNumbers.append(pageButton);
    }
}

    function updateTable(data) {
        const tbody = document.querySelector("table tbody");
        tbody.innerHTML = "";

        data.forEach(item => {
            const row = document.createElement("tr");
            row.innerHTML = `
            <td><input type="checkbox"></td>
            <td data-b_no="${item.B_NO}">${item.B_NO}</td>
            <td><span class="b_name">${item.B_NAME}</span>
                <img class="b_img" src="${item.B_IMG_NAME1}">
            </td>
            <td>${item.B_PRICE}원</td>
            <td>${new Date(item.B_REG_DATE).toLocaleString()}</td>
            <td>${new Date(item.B_MOD_DATE).toLocaleString()}</td>
            <td>0</td>
            <td>정상</td>
            <td>0</td>
            <td>0</td>
            <td>${item.B_RANK}점</td>
            <td>담기</td>
            <td>${item.B_INVENTORY}개</td>
            <td class="b-modify" data-b_no="${item.B_NO}" data-b_name="${item.B_NAME}">
                <a href="#none">수정</a>
            </td>
            <td class="b-delete" data-b_no="${item.B_NO}" data-b_name="${item.B_NAME}>
                <a href="#none">삭제</a>
            </td>
        `;
            tbody.appendChild(row);
        });
}
