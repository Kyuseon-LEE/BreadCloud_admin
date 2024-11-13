$(document).ready(function () {
    console.log('DOCUMENT IS READY');
    getGradeInfo();

    $('.table-to-excel').on('click', function () {
        convertExcel();
    })
})

const getGradeInfo = () => {
    axios.get('/member/get_grade_status?')
        .then(res => {
            let data = res.data;

            let gradeLabels = ['일반', '브론즈', '실버', '골드', '플래티넘'];
            let gradeCounts = [0, 0, 0, 0, 0];

            $.each(data, function(index, item) {
                switch (item.MG_NO) {
                    case 1:
                        $('.normalCount').text(item.count);
                        gradeCounts[0] = item.count;
                        break;
                    case 2:
                        $('.bronzeCount').text(item.count);
                        gradeCounts[1] = item.count;
                        break;
                    case 3:
                        $('.silverCount').text(item.count);
                        gradeCounts[2] = item.count;
                        break;
                    case 4:
                        $('.goldCount').text(item.count);
                        gradeCounts[3] = item.count;
                        break;
                    case 5:
                        $('.platinumCount').text(item.count);
                        gradeCounts[4] = item.count;
                        break;
                    default:
                        break;
                }
            });

            $('.normalCount').text(gradeCounts[0]);
            $('.bronzeCount').text(gradeCounts[1]);
            $('.silverCount').text(gradeCounts[2]);
            $('.goldCount').text(gradeCounts[3]);
            $('.platinumCount').text(gradeCounts[4]);

            const ctx = $('#userGradeChart')[0].getContext('2d');
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: gradeLabels,
                    datasets: [{
                        label: '가입자 수',
                        data: gradeCounts,
                        backgroundColor: [
                            'rgba(153, 102, 255, 0.6)', // 일반
                            'rgba(255, 159, 64, 0.6)',  // 브론즈
                            'rgba(54, 162, 235, 0.6)',  // 실버
                            'rgba(255, 206, 86, 0.6)',  // 골드
                            'rgba(75, 192, 192, 0.6)'   // 플래티넘
                        ],
                        borderColor: [
                            'rgba(153, 102, 255, 1)',
                            'rgba(255, 159, 64, 1)',
                            'rgba(54, 162, 235, 1)',
                            'rgba(255, 206, 86, 1)',
                            'rgba(75, 192, 192, 1)'
                        ],
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });

        })
        .catch(err => {
            alert('요청중 오류가 발생했습니다.');
        });
}

function convertExcel() {
        const workbook = XLSX.utils.book_new();
        let combinedData = [];

        $(".content table").each(function() {
            const tableData = XLSX.utils.sheet_to_json(XLSX.utils.table_to_sheet(this), { header: 1 });
            combinedData = combinedData.concat(tableData, [[""]]);
        });

        const worksheet = XLSX.utils.aoa_to_sheet(combinedData);
        XLSX.utils.book_append_sheet(workbook, worksheet, "User Grades");
        XLSX.writeFile(workbook, "유저 등급현황.xlsx");
}
