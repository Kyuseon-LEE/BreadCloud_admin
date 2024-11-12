const rowsPerPage = 10; // 페이지당 표시할 행 수
let currentPage = 1;

function displayRows() {
    const rows = document.querySelectorAll("table tr");
    rows.forEach((row, index) => {
        if (index === 0) return; // 헤더 행은 항상 표시
        const min = (currentPage - 1) * rowsPerPage + 1;
        const max = currentPage * rowsPerPage;
        row.style.display = (index >= min && index <= max) ? "" : "none";
    });
}

function setupPagination() {
    const rows = document.querySelectorAll("table tr").length - 1; // 헤더 제외한 행 수
    const pageCount = Math.ceil(rows / rowsPerPage);
    const paginationWrap = document.getElementById("pagination_wrap");
    paginationWrap.innerHTML = "";

    for (let i = 1; i <= pageCount; i++) {
        const button = document.createElement("button");
        button.innerText = i;
        button.classList.add("page-button");
        if (i === currentPage) button.classList.add("active");
        button.addEventListener("click", () => {
            currentPage = i;
            displayRows();
            document.querySelectorAll(".page-button").forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");
        });
        paginationWrap.appendChild(button);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    displayRows();
    setupPagination();
});

// 진행 상태 셀렉트 박스 표시/숨김 토글
function toggleStatusSelect(orderItemId) {
    // 특정 orderItemId에 해당하는 셀렉트 박스를 타겟팅
    const selectBox = document.getElementById(`statusSelect_${orderItemId}`);
    if (selectBox.style.display === 'none' || selectBox.style.display === '') {
        // 다른 열린 셀렉트 창 닫기
        document.querySelectorAll('.status-select').forEach(box => {
            box.style.display = 'none';
        });
        // 현재 클릭한 셀렉트 창 열기
        selectBox.style.display = 'block';
    } else {
        // 다시 클릭 시 닫기
        selectBox.style.display = 'none';
    }
}

// 서버로 상태 변경 요청
function updateOrderStatus(orderItemId, newStatus) {
    axios.post('/update_order_status', {
        orderItemId: orderItemId,
        newStatus: newStatus
    })
    .then(response => {
        alert('진행 상태가 변경되었습니다.');
        location.reload(); // 변경 사항을 적용하기 위해 페이지 새로고침
    })
    .catch(error => {
        console.error('Error updating order status:', error);
        alert('진행 상태 변경에 실패했습니다.');
    });
}

