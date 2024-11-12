const DB = require('../db/db');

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
        COUNT(OI.ORDER_NO) AS Order_Count,   
        SUM(OI.QUANTITY !=0) AS Total_Quantity 
        FROM
            TBL_MEMBER M
        JOIN
            TBL_ORDER O ON M.M_NO = O.M_NO 
        JOIN
            TBL_ORDER_ITEMS OI ON O.ORDER_NO = OI.ORDER_NO   
        GROUP BY
            M.M_GENDER                        
        ORDER BY
            M.M_GENDER;`;

            DB.query(sql, (err, result) => {
                if(err) {
                    console.log("err", err);
                    res.status(500).send(err, '[getSaledataFromGender] 데이터 가져오기 실패');
                } else {
                    console.log("result", result);
                    res.status(200).json();
                }
            })
    },

    getTotalsaleFromCategory : (req, res) => {
        let sql =`
        SELECT 
        bc.CATEGORY_NAME, 
        SUM(oi.TOTAL_AMOUNT) AS TOTAL_SALE_AMOUNT
        FROM 
            TBL_ORDER_ITEMS oi
        JOIN 
            TBL_BREAD b ON oi.BREAD_ID = b.BREAD_ID
        JOIN 
            TBL_BREAD_CATEGORY bc ON b.CATEGORY_ID = bc.CATEGORY_ID
        JOIN 
            TBL_ORDER o ON oi.ORDER_ID = o.ORDER_ID
        WHERE 
            o.ORDER_STATUS != 0 
        GROUP BY 
            bc.CATEGORY_NAME
        ORDER BY 
            TOTAL_SALE_AMOUNT DESC;`;

        DB.query(sql, (err, result) => {
            if(err) {
                console.log("[getTotalsaleFromCategory] 에러발생", err)
                res.status(500).send(err, '에러발생');
            } else {
                console.log("result------>", result)
                res.status(200).json(result);
            }
        })
    }

}

module.exports = totalSaleDao;