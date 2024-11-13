const DB = require('../db/db');
const PDFDocument = require('pdfkit'); 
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
            console.log("result------>", result);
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
            TOTAL_PRICE DESC;`;
    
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
        let sql = `SELECT * FROM TBL_ORDER_ITEMS`;
        DB.query(sql, (err, result) => {
            if(err) {
                console.log("err", err);
                res.status(500).send({ err: "문제발생" });
            } else {
                let data = result;
                const doc = new PDFDocument();
                console.log("data", data);
                res.setHeader('Content-Type', 'application/pdf');
                res.setHeader('Content-Disposition', 'attachment; filename="data_report.pdf"');

                // PDF 스트림을 응답에 파이프
                doc.pipe(fs.createWriteStream('output.pdf'));
                doc.text(res);

                // 제목 추가
                doc.fontSize(16).text('데이터 목록', { align: 'center' });

                // 데이터 리스트 출력
                doc.fontSize(12).moveDown();
                data.forEach(item => {
                    doc.text(`QUANTITY: ${item.QUANTITY}, PRICE: ${item.PRICE}, ORDER_STATUS: ${item.ORDER_STATUS}`);
                });

                // PDF 문서 종료
                doc.end();
            }
        })
    }


}

module.exports = totalSaleDao;