$(document).ready(function() {
    const urlParams = new URLSearchParams(window.location.search);
    const chatRoomId = urlParams.get('chatRoomId'); 

    const socket = io('http://localhost:3000', {
        withCredentials: true,
        transports: ['websocket'],
    });

    let adminId = 'adminId'
    socket.emit('joinRoom', {chatRoomId, adminId});
    console.log("chatRoomId", chatRoomId);

// 메시지 전송 함수
function sendMessage(chatRoomId) {
    $('#sendBtn').on('click', (e) => {
        e.preventDefault();
        
        const message = $('#message_input').val();
        const input = $('#imageInput');
        const img = input[0].files[0];  // 파일 객체 참조
        
        const formData = new FormData();
        formData.append('message', message);
        formData.append('chatRoomId', chatRoomId);

        if (img) {  // 파일이 존재할 경우에만 추가
            formData.append('img', img);
            console.log('첨부된 이미지 파일:', img);
        }

        console.log("FormData 내용:", formData);
        
        axios.post('/chat/saveMessage', formData, { 
            headers: { 'Content-Type': 'multipart/form-data' }
        })
        .then(response => {
            console.log("[메시지 인서트] axios 통신이 성공적으로 이루어졌습니다.");
            $('#message_input').val('');  
            $('#imageInput')[0].value = '';  // 파일 입력 필드 초기화

            let messageToSocket = response.data;
            let a_id = response.data.a_id;
            let imageUrl = response.data.imageUrl;
            console.log("서버로 전송할 메시지 데이터:", messageToSocket);

            // 서버로 메시지 전송
            socket.emit('message', {
                chatRoomId,
                message,
                imageUrl,  // 이미지 파일 객체 전송
                a_id
            });
        })
        .catch(error => {
            console.log("[메시지 인서트] axios 통신에 실패하였습니다.", error);
        });
    });
}

    if (chatRoomId) {
        sendMessage(chatRoomId);
        getPastMessage(chatRoomId);
    } else {
        console.log("chatRoomId가 URL에 없습니다.");
    }

    // 서버에서 메시지 수신
    socket.on('chat message', (msg) => {
        renderMessage(msg);
        
    });

    // 과거 메시지 렌더링 함수
    function renderPastMessage(pastMessages) {
        console.log("과거메시지 ####", pastMessages);
        pastMessages.forEach(msg => renderMessage(msg));
    }

    // 메시지를 렌더링하는 함수
    function renderMessage(msg) {
        const chatContainer = $('#chat');
        const messageWrapper = $('<div>').addClass('message-wrapper');
        const isUserMessage = msg.a_id != null || msg.A_ID != null;
        
        // A_ID가 null이면 other-message, 아니면 user-message
        const messageDiv = $('<div>').addClass(isUserMessage ? 'user-message' : 'other-message');
        const messageContent = $('<div>').addClass('message').text(msg.message || msg.CHAT_MESSAGE);

        if (msg.imageUrl || msg.CHAT_IMG_URL) {
            const imageUpload = msg.imageUrl || msg.CHAT_IMG_URL;
            const img = $('<img>').attr('src', `${imageUpload}`).addClass('message-img');
            
            $("#preview_container").hide();
            img.on('click', function() {
                $('#modalImage').attr('src', imageUpload);
                $('#imageModal').show();
            });
            messageContent.append(img).append('<br />');
        }

        messageDiv.append(messageContent);
        messageWrapper.append(messageDiv);
        chatContainer.append(messageWrapper);
    }

    // 과거 메시지 가져오기 함수
    function getPastMessage(chatRoomId) {
        console.log("getPastMessage()");
        console.log("chatRoomId--->", chatRoomId);

        axios.post('/chat/getPastMessage', { chatRoomId })
            .then(response => {
                console.log("##########", response.data.pastMessage);
                renderPastMessage(response.data.pastMessage);
            })
            .catch(error => {
                console.log("[getPastMessage] axios 통신에 문제가 발생했습니다.");
            });
    }

    
    // 이미지 첨부 시 미리보기 표시
    $('#imageInput').on('change', function(event) {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
          $('#preview').attr('src', e.target.result);
          $('#preview_container').show();
        };
        reader.readAsDataURL(file);
      }
    });

    // 미리보기 이미지 클릭 시 모달 창 열기
    $('#preview').on('click', function() {
      $('#modalImage').attr('src', $(this).attr('src'));
      $('#imageModal').show();
    });

    // 모달 창 닫기
    $('#closeModal').on('click', function() {
      $('#imageModal').hide();
    });


});


