const DB = require('../db/db');
const PDFDocument = require('pdfkit'); 
const xlsx = require('xlsx');
const path = require('path');
const fs = require('fs');

const daySaleDao = {
    
    getDaySaleData: (req, res) => {
        let sql = `
     SELECT 
    DATE_FORMAT(o.ORDER_DATE, '%Y-%m-%d') AS ORDER_DATE,  -- 날짜를 'YYYY-MM-DD' 형식으로 추출
    SUM(oi.QUANTITY) AS TOTAL_QUANTITY,
    SUM(oi.PRICE) AS TOTAL_PRICE
FROM 
    TBL_ORDER_ITEMS oi
JOIN 
    TBL_ORDER o ON oi.ORDER_NO = o.ORDER_NO
WHERE 
    oi.ORDER_STATUS != 0  -- 주문 상태가 0이 아닌 것만
    AND DATE(o.ORDER_DATE) = CURDATE()  -- 오늘 날짜인 주문만 필터링
GROUP BY 
    ORDER_DATE  -- 일별로 그룹화
ORDER BY 
    ORDER_DATE;  -- 날짜 오름차순으로 정렬
`;

        DB.query(sql, (err, result) => {
            if(err) {
                console.log(err)
                res.status(500).send(err, '[totalSaleDao] 데이터 가져오기에 실패했습니다.');
            } else {
                console.log('#######',result)
                res.json({result});
            }
        })

    },

    getDayMemberCount : (req, res) => {
        let sql = `SELECT 
    DATE_FORMAT(M_REG_DATE, '%Y-%m-%d') AS Day,  -- 날짜를 'YYYY-MM-DD' 형식으로 추출
    COUNT(*) AS Member_Count
    FROM 
        TBL_MEMBER
    GROUP BY 
        DATE_FORMAT(M_REG_DATE, '%Y-%m-%d')  -- 일별로 그룹화
    ORDER BY 
        Day;`;
        DB.query(sql, (err, result) => {
            if(err) {
                res.status(500).send(err, '[getMemberCount] 데이터 가져오기에 실패했습니다.')
            } else {
                console.log('result',result)
                res.json(result); 
            }
        })
    },

    getDaySaledataFromGender : (req, res) => {
        let sql = `
                SELECT
                    Day,                               -- 연도-월-일 형식으로 추출한 날짜
                    M.M_GENDER AS Gender,
                    SUM(OI.QUANTITY) AS Total_Quantity,
                    ROUND(SUM(OI.QUANTITY) * 100.0 / Daily_Total.Total_Quantity, 2) AS Gender_Percentage
                FROM
                    TBL_MEMBER M
                JOIN
                    TBL_ORDER O ON M.M_NO = O.M_NO 
                JOIN
                    TBL_ORDER_ITEMS OI ON O.ORDER_NO = OI.ORDER_NO
                JOIN
                    (SELECT DATE_FORMAT(O.ORDER_DATE, '%Y-%m-%d') AS Day,           -- 날짜를 'YYYY-MM-DD' 형식으로 추출
                            SUM(OI.QUANTITY) AS Total_Quantity
                    FROM TBL_ORDER_ITEMS OI
                    JOIN TBL_ORDER O ON OI.ORDER_NO = O.ORDER_NO
                    WHERE OI.ORDER_STATUS != 0
                    GROUP BY DATE_FORMAT(O.ORDER_DATE, '%Y-%m-%d')                  -- 일별로 그룹화
                    ) AS Daily_Total ON DATE_FORMAT(O.ORDER_DATE, '%Y-%m-%d') = Daily_Total.Day
                WHERE
                    OI.ORDER_STATUS != 0
                GROUP BY
                    Day, M.M_GENDER                          -- 일별, 성별로 그룹화
                ORDER BY
                    Day, M.M_GENDER;  
    `;
    

            DB.query(sql, (err, result) => {
                if(err) {
                    console.log("err", err);
                    res.status(500).send(err, '[getSaledataFromGender] 데이터 가져오기 실패');
                } else {
                    res.status(200).json(result);
                }
            })
    },

    getDaysaleFromCategory : (req, res) => {
        let sql = `
                SELECT 
                    CASE 
                        WHEN b.B_CATEGORY = 1 THEN '빵'
                        WHEN b.B_CATEGORY = 2 THEN '케이크'
                        WHEN b.B_CATEGORY = 3 THEN '샌드위치'
                        ELSE '기타'
                    END AS CATEGORY_NAME, 
                    EXTRACT(YEAR FROM o.ORDER_DATE) AS ORDER_YEAR,
                    EXTRACT(MONTH FROM o.ORDER_DATE) AS ORDER_MONTH,
                    EXTRACT(DAY FROM o.ORDER_DATE) AS ORDER_DAY,
                    SUM(oi.PRICE) AS TOTAL_SALE_AMOUNT
                FROM 
                    TBL_ORDER_ITEMS oi
                JOIN 
                    TBL_BREAD b ON oi.B_NO = b.B_NO
                JOIN 
                    TBL_ORDER o ON oi.ORDER_NO = o.ORDER_NO
                WHERE 
                    oi.ORDER_STATUS != 0 
                GROUP BY 
                    CATEGORY_NAME, ORDER_YEAR, ORDER_MONTH, ORDER_DAY, b.B_CATEGORY
                ORDER BY 
                    ORDER_YEAR DESC, ORDER_MONTH DESC, ORDER_DAY DESC, TOTAL_SALE_AMOUNT DESC;
    `;
        DB.query(sql, (err, result) => {
            if(err) {
                console.log("[getTotalsaleFromCategory] 에러발생", err)
                res.status(500).send(err, '에러발생');
            } else {
                res.status(200).json(result);
            }
        })
    },
    getDaySaleFromAge : (req, res) => {
        let sql = `
                SELECT
                CASE
                    WHEN M.M_AGE BETWEEN 10 AND 19 THEN '10대'
                    WHEN M.M_AGE BETWEEN 20 AND 29 THEN '20대'
                    WHEN M.M_AGE BETWEEN 30 AND 39 THEN '30대'
                    WHEN M.M_AGE BETWEEN 40 AND 49 THEN '40대'
                    WHEN M.M_AGE BETWEEN 50 AND 59 THEN '50대'
                    WHEN M.M_AGE BETWEEN 60 AND 69 THEN '60대'
                    WHEN M.M_AGE BETWEEN 70 AND 79 THEN '70대'
                    WHEN M.M_AGE >= 80 THEN '80대 이상'
                    ELSE '기타'  -- 예외 처리를 위한 기본값
                END AS Age_Group,
                EXTRACT(DAY FROM O.ORDER_DATE) AS Order_Day,  -- 일별로 그룹화
                SUM(OI.QUANTITY) AS Total_Quantity,
                SUM(OI.PRICE) AS Total_Sales,  -- 총 판매 금액 계산
                ROUND(SUM(OI.QUANTITY) * 100.0 / (SELECT SUM(OI2.QUANTITY)
                                                    FROM TBL_ORDER_ITEMS OI2
                                                    JOIN TBL_ORDER O2 ON OI2.ORDER_NO = O2.ORDER_NO
                                                    WHERE OI2.ORDER_STATUS != 0), 2) AS Percentage
            FROM
                TBL_MEMBER M
            JOIN
                TBL_ORDER O ON M.M_NO = O.M_NO
            JOIN
                TBL_ORDER_ITEMS OI ON O.ORDER_NO = OI.ORDER_NO
            WHERE
                OI.ORDER_STATUS != 0
                AND O.ORDER_DATE BETWEEN STR_TO_DATE('2024-01-01', '%Y-%m-%d') AND STR_TO_DATE('2024-12-31', '%Y-%m-%d')  -- 원하는 기간
            GROUP BY
                Age_Group, EXTRACT(DAY FROM O.ORDER_DATE), M.M_AGE  -- M.M_AGE를 GROUP BY에 추가
            ORDER BY
                EXTRACT(DAY FROM O.ORDER_DATE),  -- 일별로 정렬
                CASE
                    WHEN M.M_AGE BETWEEN 10 AND 19 THEN 1
                    WHEN M.M_AGE BETWEEN 20 AND 29 THEN 2
                    WHEN M.M_AGE BETWEEN 30 AND 39 THEN 3
                    WHEN M.M_AGE BETWEEN 40 AND 49 THEN 4
                    WHEN M.M_AGE BETWEEN 50 AND 59 THEN 5
                    WHEN M.M_AGE BETWEEN 60 AND 69 THEN 6
                    WHEN M.M_AGE BETWEEN 70 AND 79 THEN 7
                    WHEN M.M_AGE >= 80 THEN 8
                    ELSE 9
                END;


    `;

    DB.query(sql, (err, result) => {
        if(err) {
            console.log("[getTotalSaleFromAge]에러발생", err);
            res.status(500).json({ message: "[getTotalSaleFromAge]에러발생", error: err });
        } else {
            res.status(200).json(result);
        }
    })
    },

    getTopDayMember: (req, res) => {
        let sql = `
                SELECT
                m.M_ID,
                m.M_NICKNAME,
                SUM(oi.QUANTITY != 0) AS TOTAL_QUANTITY,
                SUM(b.B_PRICE) AS TOTAL_PRICE,
                mg.MG_NAME,
                m.M_MAIL,
                m.M_PHONE,
                o.ORDER_DATE  -- 주문 날짜를 추가
            FROM
                TBL_MEMBER m
            JOIN
                TBL_ORDER o ON m.M_NO = o.M_NO
            JOIN
                TBL_ORDER_ITEMS oi ON o.ORDER_NO = oi.ORDER_NO
            JOIN
                TBL_BREAD b ON oi.B_NO = b.B_NO
            JOIN
                TBL_MEMBER_GRADE mg ON m.MG_NO = mg.MG_NO
            WHERE
                o.ORDER_DATE = CURDATE()  -- 오늘 날짜로 필터링
            GROUP BY
                m.M_ID, m.M_NICKNAME, m.M_MAIL, m.M_PHONE, mg.MG_NAME, o.ORDER_DATE  -- ORDER_DATE로 그룹화
            ORDER BY
                SUM(b.B_PRICE) DESC LIMIT 10;  -- 총 판매 금액 기준 내림차순 정렬
            `;
    
        DB.query(sql, (err, result) => {
            if (err) {
                console.log("err", err);
                res.status(500).send({ err: "문제발생" });
            } else {
                console.log("result--->", result);
                res.status(200).json(result);
            }
        });
    },

    downloadDayPdf : (req, res) => {
        let queries = [
            `
            SELECT 
                DATE_FORMAT(o.ORDER_DATE, '%Y-%m-%d') AS ORDER_DAY,
                SUM(oi.QUANTITY) AS TOTAL_QUANTITY,
                SUM(oi.PRICE) AS TOTAL_PRICE
            FROM 
                TBL_ORDER_ITEMS oi
            JOIN 
                TBL_ORDER o ON oi.ORDER_NO = o.ORDER_NO
            WHERE 
                oi.ORDER_STATUS != 0
            GROUP BY 
                ORDER_DAY
            ORDER BY 
                ORDER_DAY;
            `,
        
            `
            SELECT 
                DATE_FORMAT(M_REG_DATE, '%Y-%m-%d') AS Day,
                COUNT(*) AS Member_Count
            FROM 
                TBL_MEMBER
            GROUP BY 
                DATE_FORMAT(M_REG_DATE, '%Y-%m-%d')  -- 일별로 그룹화
            ORDER BY 
                Day;
            `,
        
            `
            SELECT
                DATE_FORMAT(O.ORDER_DATE, '%Y-%m-%d') AS Day,  -- 날짜를 년-월-일 형식으로 추출
                M.M_GENDER AS Gender,
                SUM(OI.QUANTITY) AS Total_Quantity,
                ROUND(SUM(OI.QUANTITY) * 100.0 / MAX(DATE_Total.Total_Quantity), 2) AS Gender_Percentage
            FROM
                TBL_MEMBER M
            JOIN
                TBL_ORDER O ON M.M_NO = O.M_NO
            JOIN
                TBL_ORDER_ITEMS OI ON O.ORDER_NO = OI.ORDER_NO
            JOIN
                (SELECT 
                    DATE_FORMAT(O.ORDER_DATE, '%Y-%m-%d') AS Day,  -- 날짜를 년-월-일 형식으로 추출
                    SUM(OI.QUANTITY) AS Total_Quantity
                FROM 
                    TBL_ORDER_ITEMS OI
                JOIN 
                    TBL_ORDER O ON OI.ORDER_NO = O.ORDER_NO
                WHERE 
                    OI.ORDER_STATUS != 0
                GROUP BY 
                    DATE_FORMAT(O.ORDER_DATE, '%Y-%m-%d')
                ) AS DATE_Total ON DATE_FORMAT(O.ORDER_DATE, '%Y-%m-%d') = DATE_Total.Day
            WHERE
                OI.ORDER_STATUS != 0
            GROUP BY
                DATE_FORMAT(O.ORDER_DATE, '%Y-%m-%d'), M.M_GENDER
            ORDER BY
                Day, M.M_GENDER;

                `,
        
            `
            SELECT 
                CASE 
                    WHEN b.B_CATEGORY = 1 THEN '빵'
                    WHEN b.B_CATEGORY = 2 THEN '케이크'
                    WHEN b.B_CATEGORY = 3 THEN '샌드위치'
                    ELSE '기타'
                END AS CATEGORY_NAME, 
                DATE_FORMAT(o.ORDER_DATE, '%Y-%m-%d') AS ORDER_DAY,
                SUM(oi.PRICE) AS TOTAL_SALE_AMOUNT
            FROM 
                TBL_ORDER_ITEMS oi
            JOIN 
                TBL_BREAD b ON oi.B_NO = b.B_NO
            JOIN 
                TBL_ORDER o ON oi.ORDER_NO = o.ORDER_NO
            WHERE 
                oi.ORDER_STATUS != 0 
            GROUP BY 
                CATEGORY_NAME, ORDER_DAY, b.B_CATEGORY
            ORDER BY 
                ORDER_DAY DESC, TOTAL_SALE_AMOUNT DESC;
            `,
        
            `
            SELECT
                CASE
                    WHEN M.M_AGE BETWEEN 10 AND 19 THEN '10대'
                    WHEN M.M_AGE BETWEEN 20 AND 29 THEN '20대'
                    WHEN M.M_AGE BETWEEN 30 AND 39 THEN '30대'
                    WHEN M.M_AGE BETWEEN 40 AND 49 THEN '40대'
                    WHEN M.M_AGE BETWEEN 50 AND 59 THEN '50대'
                    WHEN M.M_AGE BETWEEN 60 AND 69 THEN '60대'
                    WHEN M.M_AGE BETWEEN 70 AND 79 THEN '70대'
                    WHEN M.M_AGE >= 80 THEN '80대 이상'
                    ELSE '기타'  -- 예외 처리를 위한 기본값
                END AS Age_Group,
                DATE_FORMAT(O.ORDER_DATE, '%Y-%m-%d') AS Order_Day,  -- 일별로 그룹화
                SUM(OI.QUANTITY) AS Total_Quantity,
                SUM(OI.PRICE) AS Total_Sales,  -- 총 판매 금액 계산
                ROUND(SUM(OI.QUANTITY) * 100.0 / (SELECT SUM(OI2.QUANTITY)
                                                    FROM TBL_ORDER_ITEMS OI2
                                                    JOIN TBL_ORDER O2 ON OI2.ORDER_NO = O2.ORDER_NO
                                                    WHERE OI2.ORDER_STATUS != 0), 2) AS Percentage
            FROM
                TBL_MEMBER M
            JOIN
                TBL_ORDER O ON M.M_NO = O.M_NO
            JOIN
                TBL_ORDER_ITEMS OI ON O.ORDER_NO = OI.ORDER_NO
            WHERE
                OI.ORDER_STATUS != 0
                AND O.ORDER_DATE BETWEEN STR_TO_DATE('2024-01-01', '%Y-%m-%d') AND STR_TO_DATE('2024-12-31', '%Y-%m-%d')  -- 원하는 기간
            GROUP BY
                Age_Group, DATE_FORMAT(O.ORDER_DATE, '%Y-%m-%d'), M.M_AGE  -- M.M_AGE를 GROUP BY에 추가
            ORDER BY
                DATE_FORMAT(O.ORDER_DATE, '%Y-%m-%d'),  -- 일별로 정렬
                CASE
                    WHEN M.M_AGE BETWEEN 10 AND 19 THEN 1
                    WHEN M.M_AGE BETWEEN 20 AND 29 THEN 2
                    WHEN M.M_AGE BETWEEN 30 AND 39 THEN 3
                    WHEN M.M_AGE BETWEEN 40 AND 49 THEN 4
                    WHEN M.M_AGE BETWEEN 50 AND 59 THEN 5
                    WHEN M.M_AGE BETWEEN 60 AND 69 THEN 6
                    WHEN M.M_AGE BETWEEN 70 AND 79 THEN 7
                    WHEN M.M_AGE >= 80 THEN 8
                    ELSE 9
                END;
            `
        ];
        
        const filterDataByCurrentMonth = (data, monthField) => {
            return data.filter(item => {
                const currentMonth = new Date().getMonth() + 1;
                const itemDate = new Date(item[monthField]);  // 날짜로 변환
                const itemMonth = itemDate.getMonth() + 1; // 월을 추출 (1월은 0으로 반환되므로 +1)
                return itemMonth === currentMonth; // 현재 월과 비교
            });
        };
        
        // 각 쿼리에서 필터링된 데이터 사용
        DB.query(queries[0], (err, totalSaleData) => {
            if (err) {
                console.log(err);
                return res.status(500).send({ err: "총판매건수, 판매금액 데이터 가져오기 실패" });
            }
        
            DB.query(queries[1], (err, memberCount) => {
                if (err) {
                    console.log(err);
                    return res.status(500).send({ err: "회원수 데이터 가져오기 실패" });
                }
        
                DB.query(queries[2], (err, genderSaleData) => {
                    if (err) {
                        console.log(err);
                        return res.status(500).send({ err: "구매성비 데이터 가져오기 실패" });
                    }
        
                    DB.query(queries[3], (err, categorySaleData) => {
                        if (err) {
                            console.log(err);
                            return res.status(500).send({ err: "상품별 매출 데이터 가져오기 실패" });
                        }
        
                        DB.query(queries[4], async (err, ageSaleData) => {
                            if (err) {
                                console.log(err);
                                return res.status(500).send({ err: "연령별 매출 데이터 가져오기 실패" });
                            }
        
                            // 데이터를 이번 달로 필터링
                            const filteredTotalSaleData = filterDataByCurrentMonth(totalSaleData, 'ORDER_DAY');
                            const filteredMemberCount = filterDataByCurrentMonth(memberCount, 'Day');
                            const filteredGenderSaleData = filterDataByCurrentMonth(genderSaleData, 'Day');
                            const filteredCategorySaleData = filterDataByCurrentMonth(categorySaleData, 'ORDER_DAY');
                            const filteredAgeSaleData = filterDataByCurrentMonth(ageSaleData, 'Order_Day');
        
                            // PDF 파일 생성
                            const doc = new PDFDocument({ size: 'A4', font: 'public/font/Noto_Sans_KR/static/NotoSansKR-Regular.ttf' }); // Regular 폰트를 사용
        
                            // 헤더 설정
                            doc.fontSize(20).text('일별 판매 보고서', { align: 'center' });
                            doc.moveDown();
        
                            // 데이터 추가
                            const addSection = (title, data) => {
                                doc.fontSize(14).text(title, { underline: true });
                                doc.moveDown(0.5);
        
                                data.forEach(item => {
                                    doc.fontSize(12).text(`일별: ${item.day}" ${item.title}: ${item.value}"`);
                                });
        
                                doc.moveDown();
                            };
        
                            // 각 데이터 섹션 추가
                            addSection("하루 판매 건수 및 판매 금액", filteredTotalSaleData.map(item => ({
                                day: item.ORDER_DAY,
                                title: '하루 판매 건수',
                                value: item.TOTAL_QUANTITY,
                            })));
                            addSection("회원 수", filteredMemberCount.map(item => ({
                                day: item.Day,
                                title: '회원 수',
                                value: item.Member_Count,
                            })));
                            addSection("구매 성비", filteredGenderSaleData.map(item => ({
                                day: item.Day,
                                title: `성별: ${item.Gender}`,
                                value: `${item.Gender_Percentage}% (${item.Total_Quantity}건)`,
                            })));
                            addSection("상품별 매출", filteredCategorySaleData.map(item => ({
                                day: item.ORDER_DAY,
                                title: `카테고리: ${item.CATEGORY_NAME}`,
                                value: `${item.TOTAL_SALE_AMOUNT}원`,
                            })));
                            addSection("연령별 매출", filteredAgeSaleData.map(item => ({
                                day: item.Order_Day,
                                title: `연령대: ${item.Age_Group}`,
                                value: `${item.Total_Sales}원 (${item.Total_Quantity}건)`,
                            })));
        
                            // PDF 파일 전송 설정
                            res.setHeader('Content-Type', 'application/pdf');
                            res.setHeader('Content-Disposition', 'attachment; filename="totalSaleReport.pdf"');
        
                            doc.pipe(res); // 파일을 스트림으로 전송
                            doc.end(); // PDF 생성 종료
                        });
                    });
                });
            });
        });
    },

    dayExcelDownload : (req, res) => {
        let queries = [
            `
           SELECT 
    DATE_FORMAT(o.ORDER_DATE, '%Y-%m-%d') AS ORDER_DAY,
    SUM(oi.QUANTITY) AS TOTAL_QUANTITY,
    SUM(oi.PRICE) AS TOTAL_PRICE
FROM 
    TBL_ORDER_ITEMS oi
JOIN 
    TBL_ORDER o ON oi.ORDER_NO = o.ORDER_NO
WHERE 
    oi.ORDER_STATUS != 0
    AND o.ORDER_DATE BETWEEN DATE_FORMAT(CURDATE(), '%Y-%m-01') AND LAST_DAY(CURDATE())  -- 이번 달 데이터만
GROUP BY 
    ORDER_DAY
ORDER BY 
    ORDER_DAY;
            `,
        
            `
           SELECT 
    DATE_FORMAT(M_REG_DATE, '%Y-%m-%d') AS Day,
    COUNT(*) AS Member_Count
FROM 
    TBL_MEMBER
WHERE 
    M_REG_DATE BETWEEN DATE_FORMAT(CURDATE(), '%Y-%m-01') AND LAST_DAY(CURDATE())  -- 이번 달 데이터만
GROUP BY 
    DATE_FORMAT(M_REG_DATE, '%Y-%m-%d')
ORDER BY 
    Day;
            `,
        
            `
        SELECT
    DATE_FORMAT(O.ORDER_DATE, '%Y-%m-%d') AS Day,
    M.M_GENDER AS Gender,
    SUM(OI.QUANTITY) AS Total_Quantity,
    ROUND(SUM(OI.QUANTITY) * 100.0 / MAX(DATE_Total.Total_Quantity), 2) AS Gender_Percentage
FROM
    TBL_MEMBER M
JOIN
    TBL_ORDER O ON M.M_NO = O.M_NO
JOIN
    TBL_ORDER_ITEMS OI ON O.ORDER_NO = OI.ORDER_NO
JOIN
    (SELECT 
        DATE_FORMAT(O.ORDER_DATE, '%Y-%m-%d') AS Day,
        SUM(OI.QUANTITY) AS Total_Quantity
    FROM 
        TBL_ORDER_ITEMS OI
    JOIN 
        TBL_ORDER O ON OI.ORDER_NO = O.ORDER_NO
    WHERE 
        OI.ORDER_STATUS != 0
        AND O.ORDER_DATE BETWEEN DATE_FORMAT(CURDATE(), '%Y-%m-01') AND LAST_DAY(CURDATE())  -- 이번 달 데이터만
    GROUP BY 
        DATE_FORMAT(O.ORDER_DATE, '%Y-%m-%d')
    ) AS DATE_Total ON DATE_FORMAT(O.ORDER_DATE, '%Y-%m-%d') = DATE_Total.Day
WHERE
    OI.ORDER_STATUS != 0
GROUP BY
    DATE_FORMAT(O.ORDER_DATE, '%Y-%m-%d'), M.M_GENDER
ORDER BY
    Day, M.M_GENDER;

                `,
        
            `
        SELECT 
    CASE 
        WHEN b.B_CATEGORY = 1 THEN '빵'
        WHEN b.B_CATEGORY = 2 THEN '케이크'
        WHEN b.B_CATEGORY = 3 THEN '샌드위치'
        ELSE '기타'
    END AS CATEGORY_NAME, 
    DATE_FORMAT(o.ORDER_DATE, '%Y-%m-%d') AS ORDER_DAY,
    SUM(oi.PRICE) AS TOTAL_SALE_AMOUNT
FROM 
    TBL_ORDER_ITEMS oi
JOIN 
    TBL_BREAD b ON oi.B_NO = b.B_NO
JOIN 
    TBL_ORDER o ON oi.ORDER_NO = o.ORDER_NO
WHERE 
    oi.ORDER_STATUS != 0
    AND o.ORDER_DATE BETWEEN DATE_FORMAT(CURDATE(), '%Y-%m-01') AND LAST_DAY(CURDATE())  -- 이번 달 데이터만
GROUP BY 
    CATEGORY_NAME, ORDER_DAY, b.B_CATEGORY
ORDER BY 
    ORDER_DAY DESC, TOTAL_SALE_AMOUNT DESC;
            `,
        
            `
         SELECT
    CASE
        WHEN M.M_AGE BETWEEN 10 AND 19 THEN '10대'
        WHEN M.M_AGE BETWEEN 20 AND 29 THEN '20대'
        WHEN M.M_AGE BETWEEN 30 AND 39 THEN '30대'
        WHEN M.M_AGE BETWEEN 40 AND 49 THEN '40대'
        WHEN M.M_AGE BETWEEN 50 AND 59 THEN '50대'
        WHEN M.M_AGE BETWEEN 60 AND 69 THEN '60대'
        WHEN M.M_AGE BETWEEN 70 AND 79 THEN '70대'
        WHEN M.M_AGE >= 80 THEN '80대 이상'
        ELSE '기타'
    END AS Age_Group,
    DATE_FORMAT(O.ORDER_DATE, '%Y-%m-%d') AS Order_Day,
    SUM(OI.QUANTITY) AS Total_Quantity,
    SUM(OI.PRICE) AS Total_Sales,
    ROUND(SUM(OI.QUANTITY) * 100.0 / (SELECT SUM(OI2.QUANTITY)
                                        FROM TBL_ORDER_ITEMS OI2
                                        JOIN TBL_ORDER O2 ON OI2.ORDER_NO = O2.ORDER_NO
                                        WHERE OI2.ORDER_STATUS != 0
                                        AND O2.ORDER_DATE BETWEEN DATE_FORMAT(CURDATE(), '%Y-%m-01') AND LAST_DAY(CURDATE())), 2) AS Percentage
FROM
    TBL_MEMBER M
JOIN
    TBL_ORDER O ON M.M_NO = O.M_NO
JOIN
    TBL_ORDER_ITEMS OI ON O.ORDER_NO = OI.ORDER_NO
WHERE
    OI.ORDER_STATUS != 0
    AND O.ORDER_DATE BETWEEN DATE_FORMAT(CURDATE(), '%Y-%m-01') AND LAST_DAY(CURDATE())  -- 이번 달 데이터만
GROUP BY
    Age_Group, DATE_FORMAT(O.ORDER_DATE, '%Y-%m-%d'), M.M_AGE
ORDER BY
    DATE_FORMAT(O.ORDER_DATE, '%Y-%m-%d'), 
    CASE
        WHEN M.M_AGE BETWEEN 10 AND 19 THEN 1
        WHEN M.M_AGE BETWEEN 20 AND 29 THEN 2
        WHEN M.M_AGE BETWEEN 30 AND 39 THEN 3
        WHEN M.M_AGE BETWEEN 40 AND 49 THEN 4
        WHEN M.M_AGE BETWEEN 50 AND 59 THEN 5
        WHEN M.M_AGE BETWEEN 60 AND 69 THEN 6
        WHEN M.M_AGE BETWEEN 70 AND 79 THEN 7
        WHEN M.M_AGE >= 80 THEN 8
        ELSE 9
    END;
            `
        ];

        DB.query(queries[0], (err, totalSaleData) => {
            if (err) {
                console.log(err);
                return res.status(500).send({ err: "총판매건수, 판매금액 데이터 가져오기 실패" });
            }
        
            DB.query(queries[1], (err, memberCount) => {
                if (err) {
                    console.log(err);
                    return res.status(500).send({ err: "회원수 데이터 가져오기 실패" });
                }
        
                DB.query(queries[2], (err, genderSaleData) => {
                    if (err) {
                        console.log(err);
                        return res.status(500).send({ err: "구매성비 데이터 가져오기 실패" });
                    }
        
                    DB.query(queries[3], (err, categorySaleData) => {
                        if (err) {
                            console.log(err);
                            return res.status(500).send({ err: "상품별 매출 데이터 가져오기 실패" });
                        }
        
                        DB.query(queries[4], (err, ageSaleData) => {
                            if (err) {
                                console.log(err);
                                return res.status(500).send({ err: "연령별 매출 데이터 가져오기 실패" });
                            }
        
                            // 결과 데이터를 일별로 정리
                            const results = {};
                            console.log("#########3", totalSaleData);
        
                            // 총 판매 건수, 금액 일별 데이터
                            totalSaleData.forEach(item => {
                                const day = item.ORDER_DAY; // 일별 데이터를 그대로 사용
                                results[day] = results[day] || {}; // Ensure the day exists in the results object
                                results[day]['매출량'] = item.TOTAL_QUANTITY;
                                results[day]['매출액'] = item.TOTAL_PRICE;
                            });
        
                            // 회원 수 일별 데이터
                            memberCount.forEach(item => {
                                const day = item.Day; // 일 데이터를 그대로 사용
                                results[day] = results[day] || {};
                                results[day]['회원 가입수'] = item.Member_Count;
                            });
        
                            // 성별 구매 비율 일별 데이터
                            genderSaleData.forEach(item => {
                                const day = item.Day; // 일 데이터를 그대로 사용
                                results[day] = results[day] || {};
                                results[day][`${item.Gender} Percentage`] = `${item.Gender_Percentage}%`;
                            });
        
                            // 카테고리별 매출 일별 데이터
                            categorySaleData.forEach(item => {
                                const day = item.ORDER_DAY; // 일 데이터를 그대로 사용
                                results[day] = results[day] || {};
                                results[day][`${item.CATEGORY_NAME}`] = item.TOTAL_SALE_AMOUNT;
                            });
        
                            // 연령별 판매량 및 판매금액 일별 데이터
                            ageSaleData.forEach(item => {
                                const day = item.Order_Day; // 일 데이터를 그대로 사용
                                results[day] = results[day] || {};
                                results[day][`${item.Age_Group} 판매액`] = item.Total_Sales;
                                results[day][`${item.Age_Group} 판매 수량`] = item.Total_Quantity;
                            });
        
                            // JSON 데이터 형식으로 변환
                            const formattedResults = Object.entries(results).map(([day, data]) => ({
                                Day: day,
                                ...data
                            }));
        
                            // Excel 생성
                            const ws = xlsx.utils.json_to_sheet(formattedResults);
                            const wb = xlsx.utils.book_new();
                            ws['!cols'] = [{ wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 },
                                 { wch: 20 },{ wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }];
                            xlsx.utils.book_append_sheet(wb, ws, 'Daily Data');
        
                            // Excel 파일 경로
                            const filePath = path.join(__dirname, 'DailyData.xlsx');
                            xlsx.writeFile(wb, filePath);
        
                            // 파일 다운로드
                            res.download(filePath, 'DailyData.xlsx', (err) => {
                                if (err) {
                                    console.error('Error downloading file:', err);
                                }
                                fs.unlinkSync(filePath); // 다운로드 후 파일 삭제
                            });
                        });
                    });
                });
            });
        })
    },



    
}

module.exports = daySaleDao;