$(document).ready(function(){
    initEvents();
});

const initEvents = () => {
    console.log('initEvents()');


    // 필수 이미지 업로드창 2개를 제외한 나머지 HIDE
    hideImageUploadDiv();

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
                imgAdd.html(`<img src="${e.target.result}" style="margin: 0 auto; width: 150px; height: 150px; border: 1px solid #dadada;">`)
            }
            reader.readAsDataURL(file);
        }
        imageUploadCheck();
    });
}

const hideImageUploadDiv = () => {
    console.log('hideImageUploadDiv()');
    $('.img_3').hide();
    $('.img_4').hide();
    $('.img_5').hide();
    $('.img_6').hide();
    $('.img_7').hide();
    $('.img_8').hide();
}
const showImageUploadDiv = () => {
    console.log('showImageUploadDiv()');
    $('.img_3').show();
    $('.img_4').show();
    $('.img_5').show();
    $('.img_6').show();
    $('.img_7').show();
    $('.img_8').show();
}
const imageUploadCheck = () => {
    console.log('imageUploadCheck()');
    const uploadedFiles = $('.file_input').filter(function () {
        return this.files.length > 0;
    }).length;

    if (uploadedFiles >= 2) {
        if (window.confirm('제품 이미지를 더 입력하시겠습니까?')) {
            showImageUploadDiv();
        }
    }
}