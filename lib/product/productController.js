const CLASS_NAME = '[productController]';
const statusConfig = require('../../config/statusConfig');
const productService = require('./productSerivce');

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
                console.log(prodList);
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