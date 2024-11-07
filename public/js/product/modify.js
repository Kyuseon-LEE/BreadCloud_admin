$(document).ready(function(){
    initEvents();
});

const initEvents = () => {
    console.log('initEvents()');

    // 로드될 때 체크박스 상태 확인하여 표시
    if ($('#grade-price').is(':checked')) {
        showGradeRow();
    } else {
        hideGradeRow();
    }
    // 이미지 등록 클릭시 파일 업로드창 OPEN
    $('.img_add').on('click', function () {
        $(this).next('.file_input').click();
    });

    // 이미지 등록시 해당 이미지를 바로 띄움
    $('.file_input').on('change', function () {
        const file = this.files[0];
        const imgAdd = $(this).prev('.img_add');

        if (file) {
            const reader = new FileReader();

            reader.onload = function (e) {
                if (imgAdd.find('img').length === 0) {
                    imgAdd.html(`<img class="bread_img" src="${e.target.result}" style="margin: 0 auto; width: 150px; height: 150px; border: 1px solid #dadada;">`);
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