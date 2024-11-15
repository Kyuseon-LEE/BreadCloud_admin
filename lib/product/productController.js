const CLASS_NAME = '[productController]';
const statusConfig = require('../../config/statusConfig');
const productService = require('./productSerivce');
const xlsx = require('xlsx');
const path = require('path');
const fs = require('fs');

const productController = {

    // 상품등록 페이지
    add: async (req, res) => {
        console.log(CLASS_NAME.concat('add()'));

        let selectData = await productService.selectData();

        if (selectData === statusConfig.DB_ERROR) {
            res.render('error/error');
        }
        res.render('product/add', {selectData: selectData});
    },

    // 상품등록 처리
    addConfirm: async (req, res) => {
        console.log(CLASS_NAME.concat('addConfirm()'));

        let result = await productService.addConfirm(req);
        if (result === statusConfig.ADD_SUCCESS)
            res.render('product/add_success');
        else
            res.render('product/add_fail');

    },

    // 업로드 미들웨어 작동후 file url json으로 반환
    upload: (req, res) => {
        console.log(CLASS_NAME.concat('upload()'));

        const file = req.filePath;

        res.json({
            url: file
        });
    },

    // 제품 리스트 페이지
    list: async (req, res) => {
        console.log(CLASS_NAME.concat('list()'));

        res.render('product/product_list');
    },

    // 제품 정렬 데이터 요청 API
    getProducts: async (req, res) => {
        console.log(CLASS_NAME.concat('getProducts()'));

        let data = await productService.getProducts(req);

        if (data === statusConfig.DB_ERROR)
            res.json('DB_ERROR');

        else
            res.json(data);
    },

    // 검색 데이터 요청 API
    productSearch: async (req, res) => {
        console.log(CLASS_NAME.concat('productSearch()'));

        let results = await productService.productSearch(req);
        res.json(results);
        console.log(results);
    },


    // 미사용
    productListCount: async (req, res) => {
        console.log(CLASS_NAME.concat('productListCount()'));

        let result = await productService.getProductListCount();
        if (result === statusConfig.DB_ERROR)
            res.json({message: 'error'});

        else
            res.json(result);

    },

    // 제품 수정 페이지
    productUpdate: async (req, res) => {
        console.log(CLASS_NAME.concat('productUpdate()'));

        let selectData = await productService.selectData();

        if (selectData === statusConfig.DB_ERROR) {
            res.render('error/error');
        }
        const currentItem = await productService.getCurrentProdData(req);
        console.log(currentItem);

        if (currentItem === statusConfig.DB_ERROR)
            res.render('error/error');

        else
            res.render('product/modify', {currentItem: currentItem, selectData: selectData});
    },
    productUpdateConfirm: (req, res) => {
        console.log(CLASS_NAME.concat('productUpdateConfirm()'));

        productService.prodUpdateConfirm(req)
            .then(result => {
                if (result === statusConfig.PROD_MODIFY_SUCCESS)
                    res.render('product/update_success');
                else
                    res.render('product/update_fail');


            })
            .catch(err => {
                res.render('product/update_fail');

            });
    },
    //제품 삭제 요청
     productDelete: (req, res) => {
        console.log(CLASS_NAME.concat('productDelete()'));

        productService.productDeleteConfirm(req)
            .then(result => {
                if (result > 0)
                    res.json({message: 'SUCCESS'});
                else
                    res.json({message: 'FAIL'});
            })
            .catch(err => {
                res.json({message: 'DB_ERROR'});

            })

    }
    ,

    getProduct: async (req, res) => {
        console.log(CLASS_NAME.concat('getProduct()'));

        let product = await productService.getProduct(req);
        console.log('product ==>', product);
        if (product === statusConfig.DB_ERROR)
            res.json({message: 'DB_ERROR'});

        else
            res.json(product);
    },

    qnaList: async (req, res) => {
        console.log(CLASS_NAME.concat('qnaList()'));
    
        try {
            let qnaList = await productService.qnaList();
            if (qnaList === statusConfig.DB_ERROR) {
                res.render('error/error');
            } else {
                res.render('product/qna_list', { qnaList: qnaList });
            }
        } catch (error) {
            console.error(error);
            res.render('error/error');
        }
    },

    saveAnswer: async (req, res) => {
        const { qnaId, answerContent } = req.body;
        console.log("Controller - QNA ID:", qnaId, "Answer Content:", answerContent);

        try {
            await productService.saveAnswer(qnaId, answerContent);
            res.status(200).send('답변이 저장되었습니다.');
        } catch (error) {
            console.error('Error saving answer:', error);
            res.status(500).send('답변 저장 중 오류가 발생했습니다.');
        }
    },

    orderList: (req, res) => {
        console.log(CLASS_NAME.concat('orderList()'));

        productService.getOrderList((error, orderData) => {
            if (error) {
                console.error(CLASS_NAME.concat('orderList() Error: '), error);
                res.status(500).send('Error fetching order list');
            } else {
                res.render('product/order_list', { orderData });
            }
        });
    },

    updateOrderStatus: async (req, res) => {
        const { orderItemNos, newStatus } = req.body;
        console.log("받은 주문 항목 번호들:", orderItemNos);  // 디버깅 로그
    
        if (!Array.isArray(orderItemNos) || orderItemNos.length === 0) {
            return res.status(400).json({ success: false, message: '주문이 선택되지 않았습니다.' });
        }
    
        try {
            const result = await productService.updateOrderStatus(orderItemNos, newStatus);
            if (result.success) {
                if (result.changed) {
                    res.status(200).json({ success: true, message: '주문 상태가 업데이트되었습니다.' });
                } else {
                    res.status(200).json({ success: true, message: '이미 해당 상태입니다.' });
                }
            } else {
                res.status(400).json({ success: false, message: '주문 상태 업데이트 실패' });
            }
        } catch (error) {
            console.error('주문 상태 업데이트 오류:', error);
            res.status(500).json({ success: false, message: '서버 오류로 주문 상태 업데이트에 실패했습니다.' });
        }
    },
    
    downloadExcel: async (req, res) => {
        try {
            const { orderItemNos } = req.query;

            if (!orderItemNos) {
                return res.status(400).send('주문 항목 번호가 제공되지 않았습니다.');
            }

            // Base64 디코딩
            const decodedOrderItemNos = atob(orderItemNos).split(',').map(Number);

            if (decodedOrderItemNos.length === 0) {
                return res.status(400).send('유효하지 않은 요청입니다.');
            }

            // 데이터베이스에서 데이터 조회
            const orderData = await productService.getOrderListForExcel(null, decodedOrderItemNos);

            const ws_data = [
                ['주문번호', '주문일자', '아이디', '상품명', '수량', '진행상태', '수령인', '주소', '전화번호', '총 상품금액'],
                ...orderData.map(order => {
                    const minimumFreeShippingAmount = 20000;
                    const shippingFee = 2500;
                    const totalPrice = order.PRICE < minimumFreeShippingAmount ? order.PRICE + shippingFee : order.PRICE;

                    return [
                        order.ORDER_ID,
                        order.ORDER_DATE,
                        order.M_ID,
                        order.B_NAME,
                        order.QUANTITY,
                        productController.convertOrderStatus(order.ORDER_STATUS),  
                        order.RECIPIENT,
                        `${order.ADDRESS} ${order.ZIPCODE}`,
                        order.PHONE,
                        productController.formatCurrency(totalPrice)
                    ];
                })
            ];

            const ws = xlsx.utils.aoa_to_sheet(ws_data);
            const wb = xlsx.utils.book_new();
            xlsx.utils.book_append_sheet(wb, ws, '주문목록');

            const filePath = path.join(__dirname, 'orders.xlsx');
            xlsx.writeFile(wb, filePath);

            res.download(filePath, 'orders.xlsx', (err) => {
                if (err) {
                    console.error(err);
                    res.status(500).send('엑셀 파일 생성 중 오류가 발생했습니다.');
                }
                fs.unlink(filePath, (err) => {
                    if (err) console.error('임시 파일 삭제 실패:', err);
                });
            });
        } catch (err) {
            console.error('Error in downloadExcel:', err);
            res.status(500).send('엑셀 파일 생성 중 오류가 발생했습니다.');
        }
    },

    // 주문 상태를 숫자에서 텍스트로 변환
    convertOrderStatus: (status) => {
        switch (status) {
            case 0:
                return '주문취소';
            case 1:
                return '결제완료';
            case 2:
                return '배송중';
            case 3:
                return '배송완료';
            default:
                return '미정';
        }
    },

    // 금액에 콤마 구분 추가
    formatCurrency: (amount) => {
        return amount.toLocaleString('ko-KR');
    },
    

    getProdStatus: (req, res) => {
        console.log(CLASS_NAME.concat('getProdStatus()'));

        productService.getProdStatusCount()
            .then(prodStatus => {
                console.log('result:', prodStatus);
                res.json(prodStatus);
            })
            .catch(err => {
                console.log(err);
            });
    },
    getProdListByStatus: (req, res) => {
        console.log(CLASS_NAME.concat('getProdListByStatus()'));

        productService.getProdListByStatus(req)
            .then(prodList => {
                res.json(prodList);
            })
            .catch(err => {
                console.log(err);
                res.json({message: 'DB_ERROR'});
            });

    },

    getProdByProdName: (req, res) => {
        console.log(CLASS_NAME.concat('getProdByProdName()'));

        productService.getProdByProdName(req)
            .then(prod => {
                res.json(prod);

            })
            .catch(err => {
                res.json({message: 'DB_ERROR'});

            });
    },

    getAllProducts: (req, res) => {
        console.log(CLASS_NAME.concat('getAllProducts()'));

        productService.getAllProducts()
            .then(products => {
                res.json(products);
            })
            .catch(err => {
                res.json({message: 'DB_ERROR'});
            });
    }
}

module.exports = productController;