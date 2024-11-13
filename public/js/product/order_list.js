const rowsPerPage = 10; // 페이지당 표시할 행 수
let currentPage = 1;

function displayRows(filteredRows) {
    // 페이지당 표시할 행 수에 맞게 필터링된 행만 표시
    const min = (currentPage - 1) * rowsPerPage;
    const max = currentPage * rowsPerPage;
    filteredRows.forEach((row, index) => {
        row.style.display = (index >= min && index < max) ? "" : "none";
    });
}

function setupPagination(filteredRows) {
    const pageCount = Math.ceil(filteredRows.length / rowsPerPage);
    const paginationWrap = document.getElementById("pagination_wrap");
    paginationWrap.innerHTML = "";

    for (let i = 1; i <= pageCount; i++) {
        const button = document.createElement("button");
        button.innerText = i;
        button.classList.add("page-button");
        if (i === currentPage) button.classList.add("active");
        button.addEventListener("click", () => {
            currentPage = i;
            displayRows(filteredRows); // 페이지네이션에 맞게 행을 표시
            document.querySelectorAll(".page-button").forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            // 페이지를 넘길 때 '전체 선택' 체크박스 상태와 페이지 내 체크박스 상태를 초기화
            $('#select-all').prop("checked", false); // "전체 선택" 체크박스 해제
            $(".order-checkbox").prop("checked", false); // 현재 페이지의 모든 체크박스 해제

            window.scrollTo(0, 0); // 페이지 이동 시 화면을 맨 위로 이동
        });
        paginationWrap.appendChild(button);
    }
}

$(document).ready(function () {
    let allRows = [];
    $("#order-list tr").each(function () {
        allRows.push(this); // 전체 행 저장
    });
    setupPagination(allRows); // 페이지네이션 초기화
    displayRows(allRows); // 전체 항목 표시

    // "전체 선택" 체크박스 클릭 시
    $("thead input[type='checkbox']").on("click", function () {
        const isChecked = $(this).prop("checked");  // 체크박스 상태
        const currentPageRows = getCurrentPageRows(); // 현재 페이지에 표시된 행들

        // 현재 페이지에 표시된 체크박스만 선택/해제
        currentPageRows.each(function () {
            // disabled되지 않은 체크박스만 선택/해제
            if (!$(this).prop("disabled")) {
                $(this).prop("checked", isChecked);  // 현재 페이지 내 모든 체크박스를 선택/해제
            }
        });
    });

    // 라디오 버튼 클릭 시, 상태에 맞는 주문만 표시
    $("input[name='status']").on("change", function () {
        currentPage = 1; // 필터링 시 첫 번째 페이지로 리셋
        const selectedStatus = $("input[name='status']:checked").val(); // 선택된 라디오 버튼 값 가져오기
        filterOrdersByStatus(selectedStatus);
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

    // 현재 페이지에 표시된 tr들만 반환하는 함수
    function getCurrentPageRows() {
        const currentPageRows = [];
        const min = (currentPage - 1) * rowsPerPage;
        const max = currentPage * rowsPerPage;
        
        $("#order-list tr").each(function (index) {
            if (index >= min && index < max) {
                currentPageRows.push($(this).find("input[type='checkbox']"));
            }
        });

        return $(currentPageRows);  // 선택된 체크박스들만 반환
    }

    // 페이지네이션 함수 (필터링된 데이터로만 동작)
    function displayRows(filteredRows) {
        const min = (currentPage - 1) * rowsPerPage;
        const max = currentPage * rowsPerPage;
        filteredRows.forEach((row, index) => {
            row.style.display = (index >= min && index < max) ? "" : "none";
        });
    }

    function setupPagination(filteredRows) {
        const pageCount = Math.ceil(filteredRows.length / rowsPerPage);
        const paginationWrap = document.getElementById("pagination_wrap");
        paginationWrap.innerHTML = "";
    
        for (let i = 1; i <= pageCount; i++) {
            const button = document.createElement("button");
            button.innerText = i;
            button.classList.add("page-button");
            if (i === currentPage) button.classList.add("active");
            button.addEventListener("click", () => {
                currentPage = i;
                displayRows(filteredRows); // 페이지네이션에 맞게 행을 표시
                document.querySelectorAll(".page-button").forEach(btn => btn.classList.remove("active"));
                button.classList.add("active");
    
                // 페이지를 넘길 때 '전체 선택' 체크박스 상태와 페이지 내 체크박스 상태를 초기화
                $('#select-all').prop("checked", false); // "전체 선택" 체크박스 해제
                $(".order-checkbox").prop("checked", false); // 현재 페이지의 모든 체크박스 해제
    
                window.scrollTo(0, 0); // 페이지 이동 시 화면을 맨 위로 이동
            });
            paginationWrap.appendChild(button);
        }
    }

    // "진행변경" 버튼 클릭 시 select 박스 표시
    $('.order_cancle').on('click', function () {
        const $statusCell = $(this).closest('td');
        $(this).hide(); // "진행변경" 버튼 숨기기
        $statusCell.find('.status-select').show(); // select 박스 표시
    });

    $('.status-select select').on('change', function () {
        const selectedStatus = $(this).val(); // 현재 선택된 order_status 값
        const idValue = $(this).closest('.status-select').attr('id'); // `id` 속성값 가져오기
        const orderItemNo = idValue ? idValue.replace('statusSelect_', '') : null; // `statusSelect_` 부분 제거하여 번호만 추출

        if (!orderItemNo) {
            console.error("Order item number is missing.");
            return; // orderItemNo가 없는 경우 요청을 진행하지 않음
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
                $(this).data('original', selectedStatus); // 성공 시 새로운 상태 저장
                location.reload(); // 성공 시 페이지 새로고침
            })
            .catch(error => {
                alert('진행 상태 변경에 실패했습니다.');
                console.error('오류:', error.response ? error.response.data : error.message);
                $(this).val($(this).data('original')); // 실패 시 원래 값으로 되돌림
            });
        } else {
            $(this).val($(this).data('original')); // confirm 취소 시 원래 값으로 되돌림
        }

        $(this).closest('.status-select').hide();
        $(this).closest('td').find('.order_cancle').show();
    });
    
    // Select 박스에 초기 상태 저장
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
    

    // "전체 선택" 체크박스 클릭 시 필터링된 모든 체크박스를 선택/해제하고, 선택된 상품 정보를 콘솔에 출력
    $('#select-all').on('click', function () {
        const isChecked = $(this).prop("checked");
        const selectedItems = []; // 선택된 상품 정보를 저장할 배열

        // 필터링된 모든 행의 체크박스 선택/해제 및 선택된 상품 정보 저장
        $("#order-list tr:visible").each(function () {
            const checkbox = $(this).find(".order-checkbox");
            if (!checkbox.prop("disabled")) {
                checkbox.prop("checked", isChecked);
                if (isChecked) {
                    // 선택된 상품의 정보 가져오기
                    const orderNo = $(this).find("td").eq(0).text().trim(); // 주문번호
                    const productInfo = $(this).find("td").eq(2).text().trim(); // 상품 정보
                    const quantity = $(this).find("td").eq(3).text().trim(); // 수량

                    // 선택된 상품 정보를 배열에 추가
                    selectedItems.push({
                        orderNo: orderNo,
                        productInfo: productInfo,
                        quantity: quantity
                    });
                }
            }
        });

        // 선택된 상품 정보 콘솔에 출력
        console.log("선택된 상품들:", selectedItems);
    });

});

$(document).ready(function () {
    $('#download-excel').on('click', function () {
        // 선택된 상태 필터 값 가져오기
        const selectedStatus = $("input[name='status']:checked").val();
        
        // 선택된 체크박스만 추출
        const selectedOrders = [];
        $(".order-checkbox:checked").each(function () {
            if (!$(this).prop("disabled")) {
                const orderItemNo = $(this).closest('tr').data('order-item-no');
                selectedOrders.push(orderItemNo);
            }
        });


        // GET 요청으로 엑셀 파일 다운로드
        const queryString = `status=${selectedStatus}&orderItemNos=${selectedOrders.join(',')}`;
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