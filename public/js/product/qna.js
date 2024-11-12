document.addEventListener("DOMContentLoaded", function () {
    // 모달 열기 함수 정의
    window.openAnswerModal = function (qnaId, productName) {
        document.getElementById('answerModal').style.display = 'flex';
        document.getElementById('qnaId').value = qnaId; // QNA ID 설정
        document.getElementById('productName').innerText = productName; // 상품명 설정
    }

    // 모달 닫기 함수 정의
    window.closeAnswerModal = function () {
        document.getElementById('answerModal').style.display = 'none';
    }

    // 답변 저장 이벤트
    document.getElementById('answerForm').addEventListener('submit', function (event) {
        event.preventDefault();

        const qnaId = document.getElementById('qnaId').value;
        const answerContent = document.getElementById('answerContent').value;

        // Axios를 사용해 POST 요청 보내기
        axios.post('/product/qna_answer', { qnaId, answerContent })
            .then(response => {
                alert('답변이 저장되었습니다.');
                closeAnswerModal();
                location.reload(); // 새로고침하여 답변 상태 업데이트
            })
            .catch(error => {
                alert('답변 저장 중 오류가 발생했습니다.');
                console.error("Request Error:", error);
            });
    });
});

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