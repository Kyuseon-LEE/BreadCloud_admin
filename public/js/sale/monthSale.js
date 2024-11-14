let categorySalesChart = null;  // 전역 변수로 선언하여 기존 차트를 관리

$(document).ready(function() {
    console.log("Document ready()");

    excelDownload();
    pdfDownload();
    getDaySaleData();
    getDayMemberCount();
    getDaySaledataFromGender();
    getDaysaleFromCategory();
    renderGenderChart();
    getDaySaleFromAge();
    getTopMonthMember();
    // renderChartAboutAge();
});

function getDaySaleData() {
    axios.post('/sale/getMonthSaleData')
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

function getDayMemberCount() {
    axios.post('/sale/getMonthMemberCount')
    .then(response => {
        const currentMonth = new Date().toISOString().slice(0, 7); // 현재 연도-월 (YYYY-MM 형식)
        const data = response.data;

        // 현재 달 데이터만 필터링
        const currentMonthData = data.find(item => item.Month === currentMonth);
        const memberCount = currentMonthData ? currentMonthData.Member_Count : 0;
        $('.member').text(memberCount + '명');
    })
    .catch(error => {
        console.log("[getMemberCount] 통신실패", error);
    });
}

function getDaySaledataFromGender() {
    axios.post('/sale/getMonthSaledataFromGender')
    .then(response => {
        const result = response.data;
        const labels = result.map(item => item.Month);
        console.log("labels", labels);
        const genderData = result.map(item => item.Gender)
        const quantityData = result.map(item => parseInt(item.Total_Quantity, 10));
        
        renderGenderChart(labels, genderData, quantityData);
    })
    .catch(err => {
        console.log("[getSaledataFromGender] 통신실패", err);
    });
}

function getDaysaleFromCategory() {
    axios.post('/sale/getMonthsaleFromCategory')
    .then(response => {
        const result = response.data;

        // 디폴트 라벨 (1월 ~ 12월)
        const defaultLabels = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];
        
        // 월별 매출 데이터와 카테고리별 매출 데이터를 위한 초기화
        const labels = defaultLabels;
        const categoryData = ['빵', '케이크', '샌드위치', '기타']; // 카테고리명
        const totalAmountData = new Array(12).fill(0); // 12개월 동안 총 매출 합계
        const categorySales = { '빵': new Array(12).fill(0), '케이크': new Array(12).fill(0), '샌드위치': new Array(12).fill(0), '기타': new Array(12).fill(0) };

        // 받은 데이터를 통해 월별 매출 합계를 카테고리별로 설정
        result.forEach(item => {
            const monthIndex = item.ORDER_MONTH - 1;  // 0부터 시작하는 인덱스
            const categoryIndex = categoryData.indexOf(item.CATEGORY_NAME);

            if (categoryIndex !== -1 && monthIndex !== -1) {
                // 카테고리별 매출 합산
                categorySales[item.CATEGORY_NAME][monthIndex] += parseInt(item.TOTAL_SALE_AMOUNT);
            }

            // 총 매출 합산
            totalAmountData[monthIndex] += parseInt(item.TOTAL_SALE_AMOUNT);
        });

        // 차트 렌더링
        renderSalesChart(labels, categorySales, totalAmountData);  // 총 매출액 + 카테고리별 매출액 차트
    })
    .catch(err => {
        console.log("[getMonthsaleFromCategory] 통신실패", err);
    });
}

function renderSalesChart(labels, categorySales, totalAmountData) {
    const ctx = document.getElementById('salesChart').getContext('2d');

    // 기존 차트 인스턴스가 있다면 파괴하고 새로 그립니다.
    if (window.salesChart instanceof Chart) {
        window.salesChart.destroy();
    }

    window.salesChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,  // 1월 ~ 12월
            datasets: [
                {
                    label: '빵 매출액',
                    data: categorySales['빵'],
                    backgroundColor: 'rgba(54, 162, 235, 0.6)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 1
                },
                {
                    label: '케이크 매출액',
                    data: categorySales['케이크'],
                    backgroundColor: 'rgba(255, 99, 132, 0.6)',
                    borderColor: 'rgba(255, 99, 132, 1)',
                    borderWidth: 1
                },
                {
                    label: '샌드위치 매출액',
                    data: categorySales['샌드위치'],
                    backgroundColor: 'rgba(75, 192, 192, 0.6)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 1
                },
                {
                    label: '기타 매출액',
                    data: categorySales['기타'],
                    backgroundColor: 'rgba(153, 102, 255, 0.6)',
                    borderColor: 'rgba(153, 102, 255, 1)',
                    borderWidth: 1
                },
                {
                    label: '총 매출액',
                    data: totalAmountData,
                    backgroundColor: 'rgba(255, 159, 64, 0.6)',
                    borderColor: 'rgba(255, 159, 64, 1)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            scales: {
                x: {
                    stacked: false,  // 스택 형식 해제
                    title: {
                        display: true,
                        text: '월'
                    }
                },
                y: {
                    stacked: false,  // 스택 형식 해제
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: '매출액'
                    }
                }
            }
        }
    });
}
function getDaySaleFromAge () {
    axios.post('/sale/getMonthSaleFromAge')
    .then(response => {
        let data = response.data;

        // 월별 총 판매액을 나이대별로 집계
        const months = Array.from({ length: 12 }, (_, i) => i + 1);  // 1~12월
        const ageGroups = [...new Set(data.map(item => item.Age_Group))];  // 고유한 Age_Group 목록

        // 월별로 나누어진 데이터 준비
        const salesDataByAge = ageGroups.map(ageGroup => {
            return months.map(month => {
                // 해당 월과 Age_Group에 맞는 판매액을 찾음
                const monthData = data.find(item => item.Order_Month === month && item.Age_Group === ageGroup);
                return monthData ? parseInt(monthData.Total_Sales) : 0;  // 데이터가 없으면 0
            });
        });

        // 차트에 표시할 데이터 준비
        const chartData = {
            labels: months.map(month => `${month}월`),  // x축에 1월~12월 표시
            datasets: ageGroups.map((ageGroup, index) => ({
                label: ageGroup,
                data: salesDataByAge[index],
                fill: false,  // 선은 채우지 않음
                borderColor: getColorForAgeGroup(ageGroup),  // 각 나이대별 색상 지정
                tension: 0.1
            }))
        };

        renderChartAboutAge(chartData);  // 차트 렌더링
    })
    .catch(err => {
        console.log("[getMonthSaleFromAge] 통신실패", err);
    });
}

function getTopMonthMember() {
    $.ajax({
        url: '/sale/getTopMonthMember',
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

// // 차트를 그리는 함수
function renderSalesChart(labels, categorySales, totalAmountData) {
    const ctx = document.getElementById('salesCategoryChart').getContext('2d');

    // 기존 차트 인스턴스가 있다면 파괴하고 새로 그립니다.
    if (window.salesChart instanceof Chart) {
        window.salesChart.destroy();
    }

    window.salesChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,  // 1월 ~ 12월
            datasets: [
                {
                    label: '빵 매출액',
                    data: categorySales['빵'],
                    backgroundColor: 'rgba(54, 162, 235, 1)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 1
                },
                {
                    label: '케이크 매출액',
                    data: categorySales['케이크'],
                    backgroundColor: 'rgba(255, 99, 132, 1)',
                    borderColor: 'rgba(255, 99, 132, 1)',
                    borderWidth: 1
                },
                {
                    label: '샌드위치 매출액',
                    data: categorySales['샌드위치'],
                    backgroundColor: 'rgba(75, 192, 192, 1)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 1
                },
            ]
        },
        options: {
            responsive: true,
            scales: {
                x: {
                    stacked: false,  // 스택 형식 해제
                    title: {
                        display: true,
                        text: '월'
                    }
                },
                y: {
                    stacked: false,  // 스택 형식 해제
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: '매출액'
                    }
                }
            }
        }
    });
}



// let genderSaleChart = null;
function renderGenderChart(labels = [], genderData = [], quantityData = []) {
    const defaultLabels = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];
    
    // 'YYYY-MM' 형식의 날짜에서 월만 추출하여 finalLabels 배열을 생성
    const finalLabels = labels.length > 0 
        ? labels.map(label => {
            const month = label.slice(5, 7);  // '2024-11'에서 '11' 추출
            return defaultLabels[parseInt(month, 10) - 1]; // '11' -> '11월'
        }) 
        : defaultLabels;

    console.log("finalLabels", finalLabels); // 최종 레이블

    // 남성과 여성의 데이터를 분리하여 월별 데이터를 담기 위한 초기화 배열
    const maleData = new Array(12).fill(0);
    const femaleData = new Array(12).fill(0);

    // 전달된 genderData와 quantityData를 월별로 분배
    labels.forEach((month, index) => {
        const monthIndex = parseInt(month.slice(5, 7), 10) - 1; // '2024-11' -> 10 (11월은 10번째 인덱스)
        if (genderData[index] === 'male') {
            maleData[monthIndex] = quantityData[index] || 0;
        } else if (genderData[index] === 'female') {
            femaleData[monthIndex] = quantityData[index] || 0;
        }
    });

    const ctx = document.getElementById('genderChart').getContext('2d');

    // 기존 차트 인스턴스가 존재할 경우만 destroy() 호출
    if (window.genderChart instanceof Chart) {
        window.genderChart.destroy();
    }

    // Chart.js로 막대 차트 생성
    window.genderChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: defaultLabels,
            datasets: [
                {
                    label: '남성 구매 건수',
                    data: maleData,
                    backgroundColor: 'rgba(54, 162, 235, 1)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 1
                },
                {
                    label: '여성 구매 건수',
                    data: femaleData,
                    backgroundColor: 'rgba(255, 99, 132, 1)',
                    borderColor: 'rgba(255, 99, 132, 1)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            scales: {
                x: {
                    title: {
                        display: true,
                        text: '월'
                    }
                },
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: '구매 건수'
                    }
                }
            }
        }
    });
}

function getColorForAgeGroup(ageGroup) {
    const colors = {
        '10대': 'rgb(255, 99, 132)',
        '20대': 'rgb(54, 162, 235)',
        '30대': 'rgb(255, 206, 86)',
        '40대': 'rgb(75, 192, 192)',
        '50대': 'rgb(153, 102, 255)',
        '60대': 'rgb(255, 159, 64)',
        '70대': 'rgb(199, 199, 199)',
        '80대 이상': 'rgb(255, 99, 132)',
        '기타': 'rgb(200, 200, 200)'
    };
    return colors[ageGroup] || 'rgb(100, 100, 100)';  // 기본 색상
}

function renderChartAboutAge(chartData) {
    const ctx = document.getElementById('ageSaleChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',  // 라인 차트
        data: chartData,
        options: {
            responsive: true,
            scales: {
                x: {
                    title: {
                        display: true,
                        text: '월'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: '총 판매 금액 (원)'
                    },
                    ticks: {
                        beginAtZero: true
                    }
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function (tooltipItem) {
                            return `₩${tooltipItem.raw.toLocaleString()}`;  // 툴팁에 금액 포맷팅
                        }
                    }
                }
            }
        }
    });
}

function pdfDownload() {
    $('#downloadBtn').on('click', function () {
        axios({
            url: '/sale/monthPdf',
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
        url: '/sale/monthExcelDownload',  // 서버에서 Excel을 생성하는 URL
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
