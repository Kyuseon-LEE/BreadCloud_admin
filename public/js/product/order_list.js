$(document).ready(function () {
    const rowsPerPage = 10; // 페이지당 표시할 행 수
    let currentPage = 1;
    let allRows = [];
    let filterByToday = false; // 오늘 필터 적용 여부 확인용 변수
    let filterByWeek = true; // 기본으로 1주일 필터 적용
    let filterByMonth = false; // 1달 전 필터 적용 여부 확인용 변수
    let selectedStatus = "전체"; // 초기 상태는 전체 선택

    // 모든 주문 데이터를 초기화
    $("#order-list tr").each(function () {
        allRows.push(this);
    });
    setupPagination(allRows);
    displayRows(allRows);

    // 날짜 필터 버튼: 오늘
    $('#filter-today').on('click', function () {
        filterByToday = true;
        filterByWeek = false;
        filterByMonth = false;
        applyFilters(); // 필터링 적용
    });

    // 날짜 필터 버튼: 1주일 전
    $('#filter-week').on('click', function () {
        filterByToday = false;
        filterByWeek = true;
        filterByMonth = false;
        applyFilters(); // 필터링 적용
    });

    // 날짜 필터 버튼: 1달 전
    $('#filter-month').on('click', function () {
        filterByToday = false;
        filterByWeek = false;
        filterByMonth = true;
        applyFilters(); // 필터링 적용
    });

    // 날짜 필터 버튼: 전체
    $('#filter-all').on('click', function () {
        filterByToday = false;
        filterByWeek = false;
        filterByMonth = false;
        applyFilters(); // 전체 필터링 적용
    });

    // 상태 필터 라디오 버튼 클릭 시
    $("input[name='status']").on("change", function () {
        selectedStatus = $("input[name='status']:checked").val();
        applyFilters(); // 필터링 적용
    });

    // 날짜와 상태에 따른 필터링 적용 함수
    function applyFilters() {
        const filteredRows = [];
        const today = new Date();
        today.setHours(0, 0, 0, 0); // 오늘 날짜를 자정으로 설정
        const oneWeekAgo = new Date(today);
        oneWeekAgo.setDate(today.getDate() - 7); // 1주일 전 날짜 설정
        const oneMonthAgo = new Date(today);
        oneMonthAgo.setMonth(today.getMonth() - 1); // 1달 전 날짜 설정

        $("#order-list tr").each(function () {
            const orderDateText = $(this).find(".order-date").text().split('(')[0].trim(); // 주문 날짜 텍스트 추출
            const orderDate = new Date(orderDateText);
            orderDate.setHours(0, 0, 0, 0); // 주문 날짜도 자정으로 설정하여 비교
            const orderStatus = $(this).data("status");

            // 조건 검사: 날짜 필터와 상태 필터 모두 만족할 경우만 추가
            const isDateMatch = (!filterByToday && !filterByWeek && !filterByMonth) ||
                                (filterByToday && orderDate.getTime() === today.getTime()) ||
                                (filterByWeek && orderDate >= oneWeekAgo && orderDate <= today) ||
                                (filterByMonth && orderDate >= oneMonthAgo && orderDate <= today);
            const isStatusMatch = selectedStatus === "전체" || orderStatus === parseInt(selectedStatus);

            if (isDateMatch && isStatusMatch) {
                $(this).show();
                filteredRows.push(this);
            } else {
                $(this).hide();
            }
        });

        currentPage = 1; // 필터링 시 첫 페이지로 초기화
        setupPagination(filteredRows);
        displayRows(filteredRows);
    }

    // 기존 displayRows 함수: 페이지에 따른 행 표시
    function displayRows(filteredRows) {
        const min = (currentPage - 1) * rowsPerPage;
        const max = currentPage * rowsPerPage;
        filteredRows.forEach((row, index) => {
            row.style.display = (index >= min && index < max) ? "" : "none";
        });
    }

    // 기존 setupPagination 함수: 페이지네이션 설정
    function setupPagination(filteredRows) {
        const pageCount = Math.ceil(filteredRows.length / rowsPerPage);
        const paginationWrap = document.getElementById("pagination_wrap");
        paginationWrap.innerHTML = "";

        const prevButton = document.createElement("button");
        prevButton.innerText = "이전";
        prevButton.classList.add("page-button");
        prevButton.disabled = currentPage <= 10;
        prevButton.addEventListener("click", () => {
            currentPage = Math.max(1, currentPage - 10);
            displayRows(filteredRows);
            setupPagination(filteredRows);
            clearCheckboxes();
            window.scrollTo(0, 0);
        });
        paginationWrap.appendChild(prevButton);

        const startPage = Math.floor((currentPage - 1) / 10) * 10 + 1;
        const endPage = Math.min(startPage + 9, pageCount);
        for (let i = startPage; i <= endPage; i++) {
            const button = document.createElement("button");
            button.innerText = i;
            button.classList.add("page-button");
            if (i === currentPage) button.classList.add("active");
            button.addEventListener("click", () => {
                currentPage = i;
                displayRows(filteredRows);
                setupPagination(filteredRows);
                clearCheckboxes();
                window.scrollTo(0, 0);
            });
            paginationWrap.appendChild(button);
        }

        const nextButton = document.createElement("button");
        nextButton.innerText = "다음";
        nextButton.classList.add("page-button");
        nextButton.disabled = currentPage + 10 > pageCount;
        nextButton.addEventListener("click", () => {
            currentPage = startPage + 10;
            displayRows(filteredRows);
            setupPagination(filteredRows);
            clearCheckboxes();
            window.scrollTo(0, 0);
        });
        paginationWrap.appendChild(nextButton);
    }

    function clearCheckboxes() {
        $('#select-all').prop("checked", false);
        $(".order-checkbox").prop("checked", false);
    }

    // 기존 "전체 선택" 체크박스 클릭 시 이벤트 유지
    $("thead input[type='checkbox']").on("click", function () {
        const isChecked = $(this).prop("checked");
        const currentPageRows = getCurrentPageRows();

        currentPageRows.each(function () {
            if (!$(this).prop("disabled")) {
                $(this).prop("checked", isChecked);
            }
        });
    });


    // 라디오 버튼 클릭 시, 상태에 맞는 주문만 표시
    $("input[name='status']").on("change", function () {
        currentPage = 1;
        const selectedStatus = $("input[name='status']:checked").val();
        filterOrdersByStatus(selectedStatus);
        clearCheckboxes(); // 필터 변경 시 체크박스 선택 초기화
    });

    function filterOrdersByStatus(status) {
        const filteredRows = [];
        $("#order-list tr").each(function () {
            const orderStatus = $(this).data("status");

            if (status === "전체" || orderStatus === parseInt(status)) {
                $(this).show();
                filteredRows.push(this);
            } else {
                $(this).hide();
            }
        });

        setupPagination(filteredRows);
        displayRows(filteredRows);
    }

    function getCurrentPageRows() {
        const currentPageRows = [];
        const min = (currentPage - 1) * rowsPerPage;
        const max = currentPage * rowsPerPage;
        
        $("#order-list tr").each(function (index) {
            if (index >= min && index < max) {
                currentPageRows.push($(this).find("input[type='checkbox']"));
            }
        });

        return $(currentPageRows);
    }

    $('.order_cancle').on('click', function () {
        const $statusCell = $(this).closest('td');
        $(this).hide();
        $statusCell.find('.status-select').show();
    });

    $('.status-select select').on('change', function () {
        const selectedStatus = $(this).val();
        const idValue = $(this).closest('.status-select').attr('id');
        const orderItemNo = idValue ? idValue.replace('statusSelect_', '') : null;

        if (!orderItemNo) {
            console.error("Order item number is missing.");
            return;
        }

        if (confirm('진행 상태를 변경하시겠습니까?')) {
            axios.post('/product/updateOrderStatus', {
                orderItemNo: orderItemNo,
                newStatus: selectedStatus
            }, {
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            .then(response => {
                alert(response.data.message);
                $(this).data('original', selectedStatus);
                location.reload();
            })
            .catch(error => {
                alert('진행 상태 변경에 실패했습니다.');
                console.error('오류:', error.response ? error.response.data : error.message);
                $(this).val($(this).data('original'));
            });
        } else {
            $(this).val($(this).data('original'));
        }

        $(this).closest('.status-select').hide();
        $(this).closest('td').find('.order_cancle').show();
    });

    $('.status-select select').each(function () {
        $(this).data('original', $(this).val());
    });
});


$(document).ready(function () {
    
    // '배송중' 버튼 클릭 시, 선택된 주문 상태를 '배송중'으로 업데이트
    $('#change-to-shipping').on('click', function () {
        changeOrderStatus(2); // 상태를 2(배송중)로 변경
    });

    // '결제완료' 버튼 클릭 시, 선택된 주문 상태를 '결제완료'로 업데이트
    $('#change-to-paid').on('click', function () {
        changeOrderStatus(3); // 상태를 3(배송완료)로 변경
    });

    // 상태 변경 함수
    function changeOrderStatus(newStatus) {
        const selectedOrders = [];
        $(".order-checkbox:checked").each(function () {
            if (!$(this).prop("disabled")) {
                const orderItemNo = $(this).closest('tr').data('order-item-no');
                selectedOrders.push(orderItemNo);
            }
        });
    
        console.log('선택된 주문들:', selectedOrders);  // 디버깅 로그
    
        if (selectedOrders.length > 0) {
            if (confirm('선택된 주문의 상태를 변경하시겠습니까?')) {
                axios.post('/product/updateOrderStatus', {
                    orderItemNos: selectedOrders,
                    newStatus: newStatus
                })
                .then(response => {
                    alert(response.data.message);
                    location.reload();  // 상태 변경 후 페이지 새로고침
                })
                .catch(error => {
                    alert('진행 상태 변경에 실패했습니다.');
                    console.error(error);
                });
            }
        } else {
            alert('상태를 변경할 주문을 선택해주세요.');
        }
    } 
 
});

// 전역 변수로 선언하여 두 함수에서 공유
let selectedItems = []; 

$(document).ready(function () {
    // 전체 선택 체크박스 클릭 이벤트
    $('#select-all').on('click', function () {
        const isChecked = $(this).prop("checked");
        selectedItems = []; // 선택된 항목 초기화하여 현재 페이지의 선택된 항목만 저장

        // 현재 페이지의 필터링된 모든 행의 체크박스를 선택/해제하고 선택된 상품 정보 저장
        $("#order-list tr:visible").each(function () {
            const checkbox = $(this).find(".order-checkbox");
            if (!checkbox.prop("disabled")) {
                checkbox.prop("checked", isChecked);
                if (isChecked) {
                    // 선택된 상품의 정보 가져오기
                    const orderItemNo = $(this).data('order-item-no');
                    const productInfo = $(this).find("td").eq(2).text().trim(); // 상품 정보
                    const quantity = $(this).find("td").eq(3).text().trim(); // 수량

                    // 선택된 상품 정보를 배열에 추가
                    selectedItems.push({
                        orderItemNo: orderItemNo,
                        productInfo: productInfo,
                        quantity: quantity
                    });
                }
            }
        });

        // 선택된 상품 정보 콘솔에 출력
        console.log("현재 페이지 선택된 상품들:", selectedItems);
    });

    // 엑셀 다운로드 버튼 클릭 이벤트
    $('#download-excel').on('click', function () {
        const selectedStatus = $("input[name='status']:checked").val();

        // 엑셀 다운로드 전에 현재 페이지에서 선택된 항목들을 다시 초기화하여 저장
        selectedItems = []; 
        $(".order-checkbox:checked:visible").each(function () { // 현재 페이지에서 체크된 항목만 추출
            if (!$(this).prop("disabled")) {
                const row = $(this).closest('tr');
                const orderItemNo = row.data('order-item-no');
                const productInfo = row.find("td").eq(2).text().trim(); // 상품 정보
                const quantity = row.find("td").eq(3).text().trim(); // 수량

                selectedItems.push({
                    orderItemNo: orderItemNo,
                    productInfo: productInfo,
                    quantity: quantity
                });
            }
        });

        console.log('엑셀 다운로드용 선택된 항목:', selectedItems); // 디버깅용

        // 선택된 주문 아이템 번호만 추출하여 쿼리 스트링에 추가
        const orderItemNos = selectedItems.map(item => item.orderItemNo).join(',');
        const queryString = `status=${selectedStatus}&orderItemNos=${orderItemNos}`;
        window.location.href = `/product/downloadExcel?${queryString}`;
    });
});




$(document).ready(function () {
    // 라디오 버튼 클릭 시, 상태에 맞는 주문만 표시
    $("input[name='status']").on("change", function () {
        currentPage = 1; // 필터링 시 첫 번째 페이지로 리셋
        const selectedStatus = $("input[name='status']:checked").val(); // 선택된 라디오 버튼 값 가져오기
        filterOrdersByStatus(selectedStatus);

        // 필터링 후 체크박스를 모두 해제
        $("thead input[type='checkbox']").prop("checked", false); // 헤더의 "전체 선택" 체크박스 해제
        $(".order-checkbox").prop("checked", false);  // 현재 페이지의 모든 체크박스 해제
    });

    // 주문 상태별로 필터링하여 표시
    function filterOrdersByStatus(status) {
        const filteredRows = [];
        $("#order-list tr").each(function () {
            const orderStatus = $(this).data("status"); // 각 주문의 ORDER_STATUS 값

            // 전체일 경우 모든 항목을 표시
            if (status === "전체" || orderStatus === parseInt(status)) {
                $(this).show();
                filteredRows.push(this);
            } else {
                $(this).hide();
            }
        });

        // 필터링된 행만 페이지네이션에 반영
        setupPagination(filteredRows);
        displayRows(filteredRows);
    }
});

