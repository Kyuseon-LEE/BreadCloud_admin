let filters = {};
let currentPage = 1;
let cachedData  = {};

$(document).ready(async function () {
    console.log('document is ready');

    const itemsPerPage = $('#items-per-page').val();
    await getDefaultData(currentPage, itemsPerPage);

    await initEvents();

});

const initEvents = async () => {

    // 페이지네이션 버튼 클릭 핸들러
    $('#prev-page').on('click', async function() {
        if (currentPage > 1) {
            currentPage--;

            if (cachedData[currentPage]) {
                updateTable(cachedData[currentPage]);
            } else {
                const itemsPerPage = $('#items-per-page').val();
                await getDefaultData(currentPage, itemsPerPage);
            }

            renderPagination(Object.keys(cachedData).length);
            scrollUp();
        }
    });

    // 넥스트 버튼 클릭핸들
    $('#next-page').on('click', async function() {
        currentPage++;
        const itemsPerPage = $('#items-per-page').val();

        if (cachedData[currentPage]) {
            updateTable(cachedData[currentPage]);
        } else {
            await getDefaultData(currentPage, itemsPerPage);
        }

        renderPagination(Object.keys(cachedData).length);
        scrollUp();
    });

    // 정렬버튼 클릭 핸들
    $('.sort-option').on('click', async function (e) {
        e.preventDefault();
        
        filters = { category: filters.category || null };

        const [key, value] = $(this).data('filter').split(":");
        
        if ($(this).closest('.category-options').length > 0) {
            $('.category-options .sort-option').removeClass('active');
            
            $(this).addClass('active');


            filters.category = value;
        } else {
            const ascOption = $(this).closest('.sort-group').find('.asc');
            const descOption = $(this).closest('.sort-group').find('.desc');

            if ($(this).hasClass('asc')) {
                ascOption.hide();
                descOption.show();
            } else {
                descOption.hide();
                ascOption.show();
            }
            
            $('.sort-options .sort-option').removeClass('active');
            $(this).addClass('active');
            
            filters[key] = value;
        }

        // 페이지 번호 초기화
        currentPage = 1;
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
    let searchTimeout;
    $('input[name="search"]').on('input', function (e) {
        clearTimeout(searchTimeout);

        const query = e.target.value.trim();
        console.log(query);

        if (!query) {
            $('#search_item').empty();
            $('#search_list').hide();
            return;
        }

        searchTimeout = setTimeout(() => {
            axios.get(`/product/product_search?query=${encodeURIComponent(query)}`)
                .then(res => {
                    console.log(res);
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

        // 아이템의 상세 정보 가져오기
        axios.get(`/product/get_product?b_no=${encodeURIComponent(b_no)}`)
            .then(response => {
                const item = response.data;
                console.log(item);

                updateTable([item]);

                // 검색 결과를 숨김 처리
                $('#search_item').empty();
                $('#search_list').hide();
            })
            .catch(error => {
                console.log(error);
                alert('아이템 상세 정보를 가져오는 중 오류가 발생했습니다.');
            });
    });
}
$(document).on('click', '.b-modify', async function (e) {
    let b_no = $(this).data('b_no');
    let b_name = $(this).data('b_name');
    if (confirm(`${b_name} 상품을 수정하시겠습니까?`)) {
        location.href = `/product/update?b_no=${b_no}`;
    } else {
        alert('요청이 취소되었습니다.');
    }
});

$(document).on('click', '.b-delete', async function (){
    let b_no = $(this).data('b_no');
    let b_name = $(this).data('b_name');

    if (confirm(`${b_name} ${b_no}상품을 삭제하시겠습니까?`)) {
        let response = await axios.post(`/product/delete`, {b_no: b_no});
        let message = response.data.message;

        if (message === 'SUCCESS') {
            alert('삭제가 완료되었습니다.');
            location.reload();
        } else {
            alert('처리중 오류가 발생했습니다.');
            location.reload();
        }

    } else {
        alert('요청이 취소되었습니다.');
    }
})

async function getDefaultData(page, itemsPerPage) {
    const queryString = new URLSearchParams({
        ...filters,
        page: page,
        itemsPerPage: itemsPerPage
    }).toString();

    try {
        const response = await axios.get(`/product/sorted_list?${queryString}`);
        const data = response.data;


        if (data.items.length === 0 && page > 1) {
            currentPage--;
            alert("더 이상 페이지가 없습니다.");
            return;
        }
        cachedData[page] = data.items;

        updateTable(data.items);

        renderPagination(data.totalPages);

    } catch (error) {
        console.error("데이터를 가져오는 중 오류 발생:", error);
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
                // 클릭한 페이지 번호로 currentPage 업데이트
                currentPage = i;
                await getDefaultData(currentPage, $('#items-per-page').val());
                renderPagination(totalPages);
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
            <td>${item.B_INVENTORY}개</td>
            <td class="b-modify" data-b_no="${item.B_NO}" data-b_name="${item.B_NAME}">
                <a href="#none">수정</a>
            </td>
            <td class="b-delete" data-b_no="${item.B_NO}" data-b_name="${item.B_NAME}">
                <a href="#none">삭제</a>
            </td>
        `;
            tbody.appendChild(row);
        });
}


function scrollUp() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth',
    });
}
