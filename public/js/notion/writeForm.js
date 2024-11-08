function writeForm() {
    let form = document.notion_write_form;

    if (form.faq_title.value === '') {
        alert('제목을 입력하세요.');
        form.faq_title.focus();
        return false;
    }

    if (form.faq_category.value === 'all') {  // 기본값 '전체'로 가정
        alert('카테고리를 선택하세요.');
        form.faq_category.focus();
        return false;
    }

    const editorData = CKEDITOR.instances.editor.getData(); // CKEditor가 'editor' ID를 가지고 있어야 함

    if (editorData.trim() === '') {
        alert('내용을 입력하세요.');
        CKEDITOR.instances.editor.focus();
        return false;
    }

    // 내용이 있을 경우 폼 제출
    form.submit();
}
