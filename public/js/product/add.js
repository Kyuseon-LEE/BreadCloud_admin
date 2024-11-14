$(document).ready( function(){
    initEvents();
});

const initEvents = () => {
    console.log('initEvents()');

    hideGradeRow();
    $('.img_add').on('click', function () {
        $(this).next('.file_input').click();
    });

    $('.file_input').on('change', function () {
        const file = this.files[0];
        const imgAdd = $(this).prev('.img_add');

        if (file) {
            const reader = new FileReader();

            reader.onload = function (e) {
                if (imgAdd.find('img').length === 0) {
                    imgAdd.html(`<img class="bread_img" src="${e.target.result}" style="margin: 0 auto; width: 122px; height: 122px; border: 1px solid #dadada;">`);
                } else {
                    // img 태그가 있는 경우 src만 업데이트
                    imgAdd.find('img').attr('src', e.target.result);
                }
            };
            reader.readAsDataURL(file);
        }
    });

    $('#grade-price').on('change', function () {
        if ($(this).is(':checked')) {
            showGradeRow();
        } else {
            hideGradeRow();
        }
    });
}

const hideGradeRow = () => {
    $('.grade_row').hide();
}

const showGradeRow = () => {
    $('.grade_row').show();
}

function productAddForm() {
    let form = $('form[name="product_add_form"]');

    if (form.find('[name="b_name"]').val() === '') {
        alert('제품 이름을 입력해주세요.');
        form.find('input[name="b_name"]').focus();

    } else if (form.find('[name="b_price"]').val() === '') {
        alert('제품 가격을 입력해주세요.');
        form.find('input[name="b_price"]').focus();

    } else if (form.find('[name="b_category"]').val() === '') {
        alert('카테고리를 선택해주세요');
        form.find('select[name="b_category"]').focus();

    } else if (form.find('[name="al_no"]').val() === '') {
        alert('알레르기 정보를 선택해주세요');
        form.find('select[name="al_no"]').focus();

    } else if (form.find('[name="b_weight"]').val() === '') {
        alert('무게 정보를 입력해주세요');
        form.find('input[name="b_weight"]').focus();

    } else if (form.find('[name="b_used_limit"]').val() === '') {
        alert('소비기한을 입력해주세요.');
        form.find('input[name="b_used_limit"]').focus();

    } else if (form.find('[name="b_made_date"]').val() === '') {
        alert('상품 제조일을 선택해주세요.');
        form.find('input[name="b_made_date"]').focus();

    } else if (form.find('[name="sm_no"]').val() === '') {
        alert('보관 방법을 선택해주세요.');
        form.find('select[name="sm_no"]').focus();

    } else if (form.find('[name="b_origin"]').val() === '') {
        alert('원산지를 입력해주세요.');
        form.find('input[name="b_origin"]').focus();

    } else if (form.find('[name="b_limit_sales_count"]').val() === '') {
        alert('1인 최대 구매수량 입력해주세요.');
        form.find('input[name="b_limit_sales_count"]').focus();

    } else if (form.find('[name="bs_no"]').val() === '') {
        alert('제품 상태를 입력해주세요.');
        form.find('select[name="bs_no"]').focus();

    }else if (form.find('[name="b_inventory"]').val() === '') {
        alert('재고량을 입력해주세요.');
        form.find('input[name="b_inventory"]').focus();

    } else if (form.find('[name="b_img_name1"]').get(0).files.length === 0) {
        alert('제품 사진 1을 등록해주세요.');
        form.find('input[name="b_img_name1"]').focus();

    } else if (form.find('[name="b_img_name2"]').get(0).files.length === 0) {
        alert('제품 사진 2를 등록해주세요.');
        form.find('input[name="b_img_name2"]').focus();

    } else if (form.find('[name="b_img_name3"]').get(0).files.length === 0) {
        alert('제품 사진 3을 등록해주세요.');
        form.find('input[name="b_img_name3"]').focus();

    } else {
        form.submit()
    }
}