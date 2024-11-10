$(document).ready(function() {
  // URL에서 roomId를 가져오기
  const urlParams = new URLSearchParams(window.location.search);
  const chatRoomId = urlParams.get('chatRoomId'); 
  
  // 3001번 서버 클라이언트에서 3000번 서버와 연결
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

  // chatRoomId가 존재하는 경우에만 메시지 전송 함수 실행
  if (chatRoomId) {
      sendMessage(chatRoomId);
  } else {
      console.log("chatRoomId가 URL에 없습니다.");
  }

  // 서버에서 메시지 수신
  socket.on('chat message', (msg) => {
      console.log("[클라이언트] 받은 메시지:", msg);

      let userSocketId = socket.id;
      const chatContainer = $('#chat');
      const messageWrapper = $('<div>').addClass('message-wrapper');

      const isUserMessage = msg.socketId === userSocketId;

      const messageDiv = $('<div>').addClass(isUserMessage ? 'user-message' : 'other-message');
      const messageContent = $('<div>').addClass('message').text(msg.message);
      
      if (msg.imageFile) {
          const img = $('<img>').attr('src', '/uploads/' + msg.imageFile).addClass('message-img');
          img.on('click', function() {
              $('#modalImage').attr('src', '/uploads/' + msg.imageFile);
              $('#imageModal').show();
          });
          messageContent.append(img);
      }

      const messageTime = $('<div>').addClass('message-time').text(msg.time);
      messageDiv.append(messageContent).append(messageTime);
      messageWrapper.append(messageDiv);
      chatContainer.append(messageWrapper);
  });

  // 모달 닫기
  $('#closeModal').on('click', function() {
      $('#imageModal').hide();
  });
});
