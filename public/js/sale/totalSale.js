let categorySalesChart = null;  // 전역 변수로 선언하여 기존 차트를 관리

$(document).ready(function() {
    console.log("Document ready()");

    excelDownload();
    pdfDownload();
    getMonthSaleData();
    getMonthMemberCount();
    getMonthSaledataFromGender();
    getMonthsaleFromCategory();
    renderPieChart();
    getTotalSaleFromAge();
    getTopMember();
    renderChartAboutAge();
});

function getMonthSaleData() {
    axios.post('/sale/getTotalSaleData')
    .then(response => {
        let total_quantity = parseInt(response.data.result[0].TOTAL_QUANTITY, 10);
        let total_price = parseInt(response.data.result[0].TOTAL_PRICE, 10);

        $('.amount').text(total_quantity + " 건");
        $('.price').text(total_price.toLocaleString() + " 원");
    })
    .catch(error => {
        console.log("[getTotalSaleData] 통신실패", error);
    });
}

function getMonthMemberCount() {
    axios.post('/sale/getMemberCount')
    .then(response => {
        let memberCount = response.data[0].COUNT;
        $('.member').text(memberCount + '명');
    })
    .catch(error => {
        console.log("[getMemberCount] 통신실패", error);
    });
}

function getMonthSaledataFromGender() {
    axios.post('/sale/getSaledataFromGender')
    .then(response => {
        const result = response.data;
        const labels = result.map(item => item.Gender === 'male' ? '남성' : '여성');
        const data = result.map(item => parseInt(item.Total_Quantity, 10));
        
        renderPieChart(labels, data);
    })
    .catch(err => {
        console.log("[getSaledataFromGender] 통신실패", err);
    });
}

function getMonthsaleFromCategory() {
    axios.post('/sale/getTotalsaleFromCategory')
    .then(response => {
        const result = response.data;
        const labels = result.map(item => item.CATEGORY_NAME);
        const data = result.map(item => parseInt(item.TOTAL_SALE_AMOUNT));

        renderChartAboutCategory(labels, data);
    })
    .catch(err => {
        console.log("[getTotalsaleFromCategory] 통신실패", err);
    });
}

function getTotalSaleFromAge () {
    axios.post('/sale/getTotalSaleFromAge')
    .then(response => {
        let result = response.data;

        const labels = result.map(item => item.Age_Group);  // 연령대
        const totalQuantityData = result.map(item => parseInt(item.Total_Quantity));  // Total_Quantity (Y축)
        const totalSalesData = result.map(item => parseInt(item.Total_Sales));  // Total_Sales (Y축)

        renderChartAboutAge(labels, totalQuantityData, totalSalesData);  // 차트 그리기
    })
    .catch(err => {
        console.log("[getTotalSaleFromAge] 통신실패", err);
    });
}

function getTopMember() {
    $.ajax({
        url: '/sale/getTopMember',
        method: 'POST',
        success: function(response) {
            let result = response; 
            let $tbody = $('#memberTableBody');
            $tbody.empty();

            result.forEach(member => {
                let row = $('<tr></tr>');
                // 각 데이터 항목을 새로운 셀로 생성하고 행에 추가
                row.append('<td>' + member.M_ID + '</td>');
                row.append('<td>' + member.M_NICKNAME + '</td>');
                row.append('<td>' + member.TOTAL_QUANTITY + '</td>');
                row.append('<td>' + member.TOTAL_PRICE + '</td>');
                row.append('<td>' + member.MG_NAME + '</td>');
                row.append('<td>' + member.M_MAIL + '</td>');
                row.append('<td>' + member.M_PHONE + '</td>');
                
                // 행을 tbody에 추가
                $tbody.append(row);
            });
        },
        error: function(err) {
            console.log("[getTopMember] 통신실패", err);
        }
    });
}

// 차트를 그리는 함수
function renderChartAboutCategory(labels, data) {
    const ctx = document.getElementById('categorySalesChart').getContext('2d');
    
    // 기존 차트가 있으면 삭제
    if (categorySalesChart !== null) {
        categorySalesChart.destroy();
    }

    // 새 차트 생성 및 전역 변수에 저장
    categorySalesChart = new Chart(ctx, {
        type: 'bar',  // 막대 차트
        data: {
            labels: labels,
            datasets: [{
                label: '카테고리별 총 판매 금액',
                data: data,
                backgroundColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(75, 192, 192, 1)'
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(75, 192, 192, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: '총 판매 금액 (원)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: '카테고리'
                    }
                }
            }
        }
    });
}


let genderSaleChart = null;
function renderPieChart(labels, data) {
    const ctx = document.getElementById('genderSalesChart').getContext('2d');
    
    if (genderSaleChart !== null) {
        genderSaleChart.destroy();
    }

    genderSaleChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                label: '성별 판매 비율',
                data: data,
                backgroundColor: [
                    'rgba(255, 99, 132, 1)', 
                    'rgba(0, 255, 250, 1)'  
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(0, 255, 250, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,  // 반응형
            maintainAspectRatio: false,  // 비율을 유지하지 않음
            plugins: {
                legend: {
                    position: 'top',
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const total = data.reduce((acc, val) => acc + val, 0);
                            const percentage = ((context.raw / total) * 100).toFixed(2);
                            return `${context.label}: ${context.raw}건 (${percentage}%)`;
                        }
                    }
                }
            },
            aspectRatio: 1.5 // 차트 비율을 1.5로 설정하여 크기를 줄임
        }
    });
}
function renderChartAboutAge(labels, totalQuantityData, totalSalesData) {
    // 기본 연령대 라벨 (10대 ~ 80대)
    const defaultLabels = ['10대', '20대', '30대', '40대', '50대', '60대', '70대', '80대'];

    // 들어온 데이터에서 사용될 기본 값 (연령대가 없으면 0으로 설정)
    let finalQuantityData = new Array(defaultLabels.length).fill(0);
    let finalSalesData = new Array(defaultLabels.length).fill(0);

    // parameterLabel과 defaultLabels 비교 후, 일치하는 인덱스에 값 업데이트
    labels.forEach((label, index) => {
        const dataIndex = defaultLabels.indexOf(label);  // 기본 연령대 라벨에서 해당 값의 인덱스를 찾기
        if (dataIndex !== -1) {
            finalQuantityData[dataIndex] = totalQuantityData[index];  // 해당 연령대에 맞는 판매수량
            finalSalesData[dataIndex] = totalSalesData[index];  // 해당 연령대에 맞는 판매금액
        }
    });

    // canvas 요소 가져오기
    const canvas = document.getElementById('ageSaleChart');

    // canvas 요소가 존재하는지 확인
    if (!canvas) {
        console.error("Canvas element with id 'ageSaleChart' not found!");
        return;
    }

    const ctx = canvas.getContext('2d');

    // 차트 데이터
    const chartData = {
        labels: defaultLabels,  // 연령대 (기본 라벨)
        datasets: [
            {
                label: '판매수량', 
                data: finalQuantityData,  
                borderColor: 'rgba(75, 192, 192, 1)',  
                fill: false,  
                tension: 0.1  
            },
            {
                label: '판매금액', 
                data: finalSalesData,  
                borderColor: 'rgba(153, 102, 255, 1)', 
                fill: false,  
                tension: 0.1  
            }
        ]
    };

    // 차트 옵션 설정
    const chartOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',  // 범례 위치
            },
            tooltip: {
                mode: 'index',  // 툴팁 표시 모드
                intersect: false,  // 인터섹트 방식 사용 안 함
            },
        },
        scales: {
            y: {
                beginAtZero: true,  // y축 0부터 시작
                title: {
                    display: true,
                    text: 'Value',  // y축 제목
                }
            }
        }
    };

    // 이전 차트가 존재하면 제거
    if (window.myChart) {
        window.myChart.destroy();
    }

    // 새로운 차트 생성
    window.myChart = new Chart(ctx, {
        type: 'line',  // 차트 타입 (선 차트)
        data: chartData,
        options: chartOptions
    });
}

function pdfDownload() {
    $('#downloadBtn').on('click', function () {
        axios({
            url: '/sale/pdf',
            method: 'POST',
            responseType: 'blob' // PDF 파일을 바이너리로 받아오기 위해 responseType을 'blob'으로 설정
        })
        .then(response => {
            console.log("[axios] 다운로드 성공");

            // Blob 객체 생성
            const blob = new Blob([response.data], { type: 'application/pdf' });
            
            // 다운로드 링크 생성 및 클릭
            const downloadUrl = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.download = 'data_report.pdf'; // 다운로드 파일 이름 설정
            link.click();
            
            // 메모리 해제
            URL.revokeObjectURL(downloadUrl);
        })
        .catch(err => {
            console.log("[axios] 다운로드 실패", err);
        });
    });
}

function excelDownload() {
    $('#ExceldownloadBtn').on('click', function () {
        console.log("ExceldownloadBtn click!!")
      axios({
        method: 'POST',
        url: '/sale/excelDownload',  // 서버에서 Excel을 생성하는 URL
        responseType: 'blob',  // 서버 응답을 blob 형식으로 처리
      })
      .then(response => {
        const blob = response.data;  // Axios에서 반환된 blob 데이터
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'TotalSale.xlsx';  // 다운로드될 파일명
        link.click();
        // URL 객체 해제
        window.URL.revokeObjectURL(url);
      })
      .catch(error => console.error('Error downloading file:', error));
    });
  }

