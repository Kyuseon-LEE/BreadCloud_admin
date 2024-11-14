$(document).ready(function () {

    getSignUpTrend();
    getGenderAndAgeTrend();

    $(document).ready(function () {
        $('.tab-btn').on('click', function () {
            $('.tab-btn').removeClass('active');
            $(this).addClass('active');

            $('.tab-content').hide();

            const tabId = $(this).data('tab');
            $('#' + tabId).show();
        });
    });
})

const getSignUpTrend = () => {
    axios.get('/member/getSignUpTrend')
        .then(res => {
            let msg = res.data.message;
            if (msg) {
                console.log(msg);
                alert('요청 중 오류가 발생했습니다.');
            } else {
                const data = res.data[0]; // 응답 데이터 객체 가져오기

                const { last_7_days_users, last_30_days_users, total_users } = data;
                $('#total-users').text(data.total_users);
                $('#last-week-users').text(data.last_7_days_users);
                $('#last-month-users').text(data.last_30_days_users);

                const ctx = $('#userStatisticsChart');
                const userStatisticsChart = new Chart(ctx, {
                    type: 'bar',
                    data: {
                        labels: ['최근 일주일', '최근 한 달', '총 가입자'],
                        datasets: [{
                            label: '가입자 수',
                            data: [last_7_days_users, last_30_days_users, total_users],
                            backgroundColor: 'rgba(75, 192, 192, 0.2)',
                            borderColor: 'rgba(75, 192, 192, 1)',
                            borderWidth: 1
                        }]
                    },
                    options: {
                        scales: {
                            y: {
                                beginAtZero: true,
                                title: {
                                    display: true,
                                    text: '가입자 수'
                                }
                            }
                        }
                    }
                });
            }
        })
        .catch(err => console.log(err));
}

const getGenderAndAgeTrend = () => {
    axios.get('/member/getGenderAndAgeTrend')
        .then(res => {
            console.log(res);
            let msg = res.data.message;
            if (msg) {
                console.log(msg);
                alert('요청 중 오류가 발생했습니다.');
            } else {
                const data = res.data;
                const maleUsers = data.filter(item => item.M_GENDER === 'male')
                    .reduce((sum, item) => sum + item.user_count, 0);
                const femaleUsers = data.filter(item => item.M_GENDER === 'female')
                    .reduce((sum, item) => sum + item.user_count, 0);

                $('#male-users').text(maleUsers);
                $('#female-users').text(femaleUsers);

                const ageGroups = [...new Set(data.map(item => item.M_AGE))];
                const maleCounts = ageGroups.map(age => {
                    const maleData = data.find(item => item.M_AGE === age && item.M_GENDER === 'male');
                    return maleData ? maleData.user_count : 0;
                });
                const femaleCounts = ageGroups.map(age => {
                    const femaleData = data.find(item => item.M_AGE === age && item.M_GENDER === 'female');
                    return femaleData ? femaleData.user_count : 0;
                });

                // 차트 생성
                const ctx = document.getElementById('genderAgeChart').getContext('2d');
                new Chart(ctx, {
                    type: 'bar',
                    data: {
                        labels: ageGroups,
                        datasets: [
                            {
                                label: '남성',
                                data: maleCounts,
                                backgroundColor: 'rgba(54, 162, 235, 0.5)',
                                borderColor: 'rgba(54, 162, 235, 1)',
                                borderWidth: 1
                            },
                            {
                                label: '여성',
                                data: femaleCounts,
                                backgroundColor: 'rgba(255, 99, 132, 0.5)',
                                borderColor: 'rgba(255, 99, 132, 1)',
                                borderWidth: 1
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        scales: {
                            y: {
                                beginAtZero: true,
                                title: {
                                    display: true,
                                    text: '사용자 수'
                                }
                            },
                            x: {
                                title: {
                                    display: true,
                                    text: '연령대'
                                }
                            }
                        }
                    }
                });
            }
        })
        .catch(err => console.log(err));
}
