const DB = require('../db/db');
const PDFDocument = require('pdfkit'); 
const xlsx = require('xlsx');
const path = require('path');
const fs = require('fs');

const totalSaleDao = {
    
    getTotalSaleData: (req, res) => {
        let sql = `SELECT 
        SUM(QUANTITY) AS TOTAL_QUANTITY,
        SUM(PRICE) AS TOTAL_PRICE 
        FROM 
        TBL_ORDER_ITEMS 
        WHERE ORDER_STATUS != 0`;

        DB.query(sql, (err, result) => {
            if(err) {
                res.status(500).send(err, '[totalSaleDao] 데이터 가져오기에 실패했습니다.');
            } else {
                res.json({result});
            }
        })

    },

    getMemberCount : (req, res) => {
        let sql = `SELECT COUNT(*)AS COUNT FROM TBL_MEMBER`;
        DB.query(sql, (err, result) => {
            if(err) {
                res.status(500).send(err, '[getMemberCount] 데이터 가져오기에 실패했습니다.')
            } else {
                res.json(result); 
            }
        })
    },

    getSaledataFromGender : (req, res) => {
        let sql = `
        SELECT
            M.M_GENDER AS Gender,              
            SUM(OI.QUANTITY) AS Total_Quantity,
            ROUND(SUM(OI.QUANTITY) * 100.0 / (SELECT SUM(OI2.QUANTITY)
                                              FROM TBL_ORDER_ITEMS OI2
                                              JOIN TBL_ORDER O2 ON OI2.ORDER_NO = O2.ORDER_NO
                                              WHERE OI2.ORDER_STATUS != 0), 2) AS Gender_Percentage
        FROM
            TBL_MEMBER M
        JOIN
            TBL_ORDER O ON M.M_NO = O.M_NO 
        JOIN
            TBL_ORDER_ITEMS OI ON O.ORDER_NO = OI.ORDER_NO   
        WHERE
            OI.ORDER_STATUS != 0 
        GROUP BY
            M.M_GENDER                        
        ORDER BY
            M.M_GENDER;
    `;
    

            DB.query(sql, (err, result) => {
                if(err) {
                    console.log("err", err);
                    res.status(500).send(err, '[getSaledataFromGender] 데이터 가져오기 실패');
                } else {
                    console.log("result----->", result);
                    res.status(200).json(result);
                }
            })
    },

    getTotalsaleFromCategory : (req, res) => {
        let sql = `
        SELECT 
            CASE 
                WHEN b.B_CATEGORY = 1 THEN '빵'
                WHEN b.B_CATEGORY = 2 THEN '케이크'
                WHEN b.B_CATEGORY = 3 THEN '샌드위치'
                ELSE '기타'
            END AS CATEGORY_NAME, 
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
            b.B_CATEGORY
        ORDER BY 
            TOTAL_SALE_AMOUNT DESC;
    `;
        DB.query(sql, (err, result) => {
            if(err) {
                console.log("[getTotalsaleFromCategory] 에러발생", err)
                res.status(500).send(err, '에러발생');
            } else {
                console.log("result", result)
                res.status(200).json(result);
            }
        })
    },
    getTotalSaleFromAge : (req, res) => {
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
        ELSE '기타' -- 예외 처리를 위한 기본값
    END AS Age_Group,
    SUM(OI.QUANTITY) AS Total_Quantity,
    SUM(OI.QUANTITY * OI.PRICE) AS Total_Sales,  -- 총 판매 금액 계산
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
GROUP BY
    Age_Group, M.M_AGE  -- M.M_AGE 추가
ORDER BY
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
            console.log("getTotalSaleFromAge------>", result);
            res.status(200).json(result);
        }
    })
    },

    getTopMember: (req, res) => {
        let sql = `SELECT
            m.M_ID,
            m.M_NICKNAME,
            SUM(oi.QUANTITY != 0) AS TOTAL_QUANTITY,
            SUM(oi.QUANTITY * b.B_PRICE) AS TOTAL_PRICE,
            mg.MG_NAME,
            m.M_MAIL,
            m.M_PHONE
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
        GROUP BY
            m.M_ID, m.M_NICKNAME, m.M_MAIL, m.M_PHONE, mg.MG_NAME
        ORDER BY
            TOTAL_PRICE DESC LIMIT 10;`;
    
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

    downloadTotalPdf : (req, res) => {
        // SQL 쿼리 실행
        const queries = [
            `SELECT SUM(QUANTITY) AS TOTAL_QUANTITY, SUM(PRICE) AS TOTAL_PRICE FROM TBL_ORDER_ITEMS WHERE ORDER_STATUS != 0`,
            `SELECT COUNT(*) AS MEMBER_COUNT FROM TBL_MEMBER`,
            `SELECT 
                M.M_GENDER AS Gender, 
                SUM(OI.QUANTITY) AS Total_Quantity, 
                ROUND(SUM(OI.QUANTITY) * 100.0 / (SELECT SUM(QUANTITY) FROM TBL_ORDER_ITEMS WHERE ORDER_STATUS != 0), 2) AS Gender_Percentage 
                FROM 
                    TBL_MEMBER M
                JOIN 
                    TBL_ORDER O ON M.M_NO = O.M_NO
                JOIN 
                    TBL_ORDER_ITEMS OI ON O.ORDER_NO = OI.ORDER_NO
                WHERE 
                    OI.ORDER_STATUS != 0
                GROUP BY 
                    M.M_GENDER;`,
            `SELECT 
                CASE 
                    WHEN B_CATEGORY = 1 THEN '빵'
                    WHEN B_CATEGORY = 2 THEN '케이크'
                    WHEN B_CATEGORY = 3 THEN '샌드위치'
                    ELSE '기타' 
                END AS CATEGORY_NAME, 
                SUM(PRICE) AS TOTAL_SALE_AMOUNT 
            FROM 
                TBL_ORDER_ITEMS OI 
            JOIN 
                TBL_BREAD B ON OI.B_NO = B.B_NO 
            WHERE 
                OI.ORDER_STATUS != 0 
            GROUP BY 
                B_CATEGORY

            UNION ALL

            SELECT 
                '총합' AS CATEGORY_NAME, 
                SUM(PRICE) AS TOTAL_SALE_AMOUNT 
            FROM 
                TBL_ORDER_ITEMS OI 
            JOIN 
                TBL_BREAD B ON OI.B_NO = B.B_NO 
            WHERE 
                OI.ORDER_STATUS != 0;`,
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
                    ELSE '기타' -- 예외 처리를 위한 기본값
                END AS Age_Group,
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
            GROUP BY
                Age_Group, M.M_AGE  -- M.M_AGE 추가
            ORDER BY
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

                            console.log("구매성비 데이터", genderSaleData);
                            console.log("상품별 데이터", categorySaleData);
                            console.log("연령별 데이터", ageSaleData);
    
                            const doc = new PDFDocument({ size: 'A4', font: 'public/font/Noto_Sans_KR/static/NotoSansKR-Regular.ttf' }); // Regular 폰트를 사용
                            res.setHeader('Content-Type', 'application/pdf');
                            res.setHeader('Content-Disposition', 'attachment; filename="totalSaleReport.pdf"');
                            doc.pipe(res);
                        
                            // 문서 제목
                            doc.fontSize(18).font('public/font/Noto_Sans_KR/static/NotoSansKR-Bold.ttf').text('총 판매 보고서', { align: 'center' }); // Bold 폰트를 사용
                            doc.moveDown();
                        
                            // 총 판매 건수 및 판매 금액
                            doc.fontSize(12).font('public/font/Noto_Sans_KR/static/NotoSansKR-Regular.ttf').text(`총판매건수: ${totalSaleData[0].TOTAL_QUANTITY}`, { align: 'left' });
                            doc.text(`총판매금액: ${totalSaleData[0].TOTAL_PRICE}원`, { align: 'left' });
                            doc.moveDown();
                        
                            // 회원수
                            doc.text(`회원수: ${memberCount[0].MEMBER_COUNT}`, { align: 'left' });
                            doc.moveDown();
                        
                            // 구매 성비 테이블
                            doc.fontSize(14).font('public/font/Noto_Sans_KR/static/NotoSansKR-Bold.ttf').text('구매성비:', { align: 'left' }); // Bold 폰트를 사용
                            doc.fontSize(12).font('public/font/Noto_Sans_KR/static/NotoSansKR-Regular.ttf').moveDown();
                        
                            // 테이블 헤더
                            doc.text('성별', { continued: true }).text('구매건수', { align: 'center', continued: true }).text('비율', { align: 'right' });
                            doc.moveDown();
                        
                            // 선 그리기
                            doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();  // 헤더 아래 선
                        
                            // 테이블 데이터
                            genderSaleData.forEach(item => {
                                doc.text(item.Gender, { continued: true }).text(item.Total_Quantity, { align: 'center', continued: true }).text(`${item.Gender_Percentage}%`, { align: 'right' });
                                doc.moveDown();
                                doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();  // 각 데이터 행 아래 선
                            });
                            doc.moveDown();
                        
                            // 상품별 매출 테이블
                            doc.fontSize(14).font('public/font/Noto_Sans_KR/static/NotoSansKR-Bold.ttf').text('상품별 매출:', { align: 'left' }); // Bold 폰트를 사용
                            doc.fontSize(12).font('public/font/Noto_Sans_KR/static/NotoSansKR-Regular.ttf').moveDown();
                        
                            // 테이블 헤더
                            doc.text('상품', { continued: true }).text('매출액', { align: 'right' });
                            doc.moveDown();
                        
                            // 선 그리기
                            doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();  // 헤더 아래 선
                        
                            // 테이블 데이터
                            categorySaleData.forEach(item => {
                                doc.text(item.CATEGORY_NAME, { continued: true }).text(`${item.TOTAL_SALE_AMOUNT}원`, { align: 'right' });
                                doc.moveDown();
                                doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();  // 각 데이터 행 아래 선
                            });
                            doc.moveDown();
                        
                            // 연령별 매출 테이블
                            doc.fontSize(14).font('public/font/Noto_Sans_KR/static/NotoSansKR-Bold.ttf').text('연령별 매출:', { align: 'left' }); // Bold 폰트를 사용
                            doc.fontSize(12).font('public/font/Noto_Sans_KR/static/NotoSansKR-Regular.ttf').moveDown();
                        
                            // 테이블 헤더
                            doc.text('연령대', { continued: true }).text('구매건수', { align: 'center', continued: true }).text('매출액', { align: 'right' });
                            doc.moveDown();
                        
                            // 선 그리기
                            doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();  // 헤더 아래 선
                        
                            // 테이블 데이터
                            ageSaleData.forEach(item => {
                                doc.text(item.Age_Group, { continued: true }).text(item.Total_Quantity, { align: 'center', continued: true }).text(`${item.Total_Sales}원`, { align: 'right' });
                                doc.moveDown();
                                doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();  // 각 데이터 행 아래 선
                            });
                        
                            // PDF 문서 종료
                            doc.end();
                        });
                    });
                });
            });
        });
    },

    
    excelDownload: (req, res) => {
        const queries = [
            `SELECT SUM(QUANTITY) AS TOTAL_QUANTITY, SUM(PRICE) AS TOTAL_PRICE FROM TBL_ORDER_ITEMS WHERE ORDER_STATUS != 0`,
            `SELECT COUNT(*) AS MEMBER_COUNT FROM TBL_MEMBER`,
            `SELECT 
                M.M_GENDER AS Gender, 
                SUM(OI.QUANTITY) AS Total_Quantity, 
                ROUND(SUM(OI.QUANTITY) * 100.0 / (SELECT SUM(QUANTITY) FROM TBL_ORDER_ITEMS WHERE ORDER_STATUS != 0), 2) AS Gender_Percentage 
            FROM 
                TBL_MEMBER M
            JOIN 
                TBL_ORDER O ON M.M_NO = O.M_NO
            JOIN 
                TBL_ORDER_ITEMS OI ON O.ORDER_NO = OI.ORDER_NO
            WHERE 
                OI.ORDER_STATUS != 0
            GROUP BY 
                M.M_GENDER`,
            `SELECT 
                CASE 
                    WHEN B_CATEGORY = 1 THEN '빵'
                    WHEN B_CATEGORY = 2 THEN '케이크'
                    WHEN B_CATEGORY = 3 THEN '샌드위치'
                    ELSE '기타' 
                END AS CATEGORY_NAME, 
                SUM(PRICE) AS TOTAL_SALE_AMOUNT 
            FROM 
                TBL_ORDER_ITEMS OI 
            JOIN 
                TBL_BREAD B ON OI.B_NO = B.B_NO 
            WHERE 
                OI.ORDER_STATUS != 0 
            GROUP BY 
                B_CATEGORY
            UNION ALL
            SELECT 
                '총합' AS CATEGORY_NAME, 
                SUM(PRICE) AS TOTAL_SALE_AMOUNT 
            FROM 
                TBL_ORDER_ITEMS OI 
            JOIN 
                TBL_BREAD B ON OI.B_NO = B.B_NO 
            WHERE 
                OI.ORDER_STATUS != 0`,
            `SELECT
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
                SUM(OI.QUANTITY) AS Total_Quantity,
                SUM(OI.PRICE) AS Total_Sales,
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
            GROUP BY
                Age_Group, M.M_AGE
            ORDER BY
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
                END`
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
                            l
                            
                            // 결과 데이터를 합침
                            const results = [
                                { title: "총 판매 수량", value: totalSaleData[0].TOTAL_QUANTITY },
                                { title: "총 판매 금액", value: totalSaleData[0].TOTAL_PRICE },
                                { title: "회원 수", value: memberCount[0].MEMBER_COUNT },
                                ...genderSaleData.map(item => ({
                                    title: `성별 ${item.Gender} 비율`,
                                    value: `${item.Gender_Percentage}%`
                                })),
                                ...categorySaleData.map(item => ({
                                    title: `${item.CATEGORY_NAME} 매출`,
                                    value: item.TOTAL_SALE_AMOUNT
                                })),
                                ...ageSaleData.map(item => ({
                                    title: `${item.Age_Group} 연령대 매출`,
                                    value: item.Total_Sales
                                })),
                                ...ageSaleData.map(item => ({
                                    title: `${item.Age_Group} 연령대 판매량`,
                                    value: item.Total_Quantity
                                })),
                                ...ageSaleData.map(item => ({
                                    title: `${item.Age_Group} 연령대 퍼센트`,
                                    value: item.Percentage
                                }))
                            ];
    
                            // Excel 생성
                            const ws = xlsx.utils.json_to_sheet(results);
                            const wb = xlsx.utils.book_new();
                            ws['!cols'] = [
                                { wch: 20 }, // a 열 너비 설정
                                { wch: 20 }  // b 열 너비 설정
                            ];
                            xlsx.utils.book_append_sheet(wb, ws, 'Data');
    
                            // Excel 파일 경로
                            const filePath = path.join(__dirname, 'TotalSale.xlsx');
                            xlsx.writeFile(wb, filePath);
    
                            // 파일 다운로드
                            res.download(filePath, 'TotalSale.xlsx', (err) => {
                                if (err) {
                                    console.error('Error downloading file:', err);
                                }
                                // 파일 삭제
                                fs.unlinkSync(filePath);
                            });
                        });
                    });
                });
            });
        });
    }
    

}

module.exports = totalSaleDao;