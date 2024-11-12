$(document).ready(function() {
    const urlParams = new URLSearchParams(window.location.search);
    const chatRoomId = urlParams.get('chatRoomId'); 

    const socket = io('http://localhost:3000', {
        withCredentials: true,
        transports: ['websocket'],
    });

    socket.emit('joinRoom', chatRoomId);
    console.log("chatRoomId", chatRoomId);

    // 메시지 전송 함수
    function sendMessage(chatRoomId) {
        $('#sendBtn').on('click', (e) => {
            e.preventDefault();
            const message = $('#message_input').val();
            const imageFile = $('#imageInput')[0];
            const formData = new FormData();
            formData.append('message', message);
            formData.append('chatRoomId', chatRoomId);

            if (imageFile && imageFile.files.length > 0) {
                formData.append('imageFile', imageFile.files[0]);
            }

            axios.post('/chat/saveMessage', formData, { 
                headers: { 'Content-Type': 'multipart/form-data' }
            })
            .then(response => {
                console.log("[메시지 인서트] axios 통신이 성공적으로 이루어졌습니다.");
                $('#message_input').val('');  
                $('#imageInput').val('');  

                let messageFromSocket = response.data;
                console.log("messageFromSocket", messageFromSocket);

                // 서버로 메시지 전송
                socket.emit('message', {
                    chatRoomId,
                    message,
                    imageFile: imageFile.files.length > 0 ? imageFile.files[0].name : null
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
        const chatContainer = $('#chat');
        pastMessages.forEach(msg => renderMessage(msg));
    }

    // 메시지를 렌더링하는 함수
    function renderMessage(msg) {
        const chatContainer = $('#chat');
        const messageWrapper = $('<div>').addClass('message-wrapper');
        const isUserMessage = msg.A_ID !== null;  // A_ID가 null이 아니면 사용자 메시지로 간주
5
        // A_ID가 null이면 other-message, 아니면 user-message
        const messageDiv = $('<div>').addClass(isUserMessage ? 'user-message' : 'other-message');
        const messageContent = $('<div>').addClass('message').text(msg.message || msg.CHAT_MESSAGE);

        if (msg.imageFile || msg.CHAT_IMG_URL) {
            console.log("msg.imageFile---->", msg.imageFile);
            const imageUrl = msg.imageFile ? `/messageImg/${msg.imageFile}` : `/messageImg/${msg.CHAT_IMG_URL}`;
            const img = $('<img>').attr('src', `${imageUrl}`).addClass('message-img');
            img.on('click', function() {
                $('#modalImage').attr('src', imageUrl);
                $('#imageModal').show();
            });
            messageContent.append(img);
        }

        const messageTime = $('<div>').addClass('message-time').text(new Date(msg.CHAT_REG_DATE || Date.now()).toLocaleString());
        messageDiv.append(messageContent).append(messageTime);
        messageWrapper.append(messageDiv);
        chatContainer.append(messageWrapper);
    }

    // 과거 메시지 가져오기 함수
    function getPastMessage(chatRoomId) {
        console.log("getPastMessage()");
        console.log("chatRoomId--->", chatRoomId);

        axios.post('/chat/getPastMessage', { chatRoomId })
            .then(response => {
                console.log("[getPastMessage] axios 통신을 성공적으로 했습니다.");
                console.log("Past Messages:", response.data); 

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


