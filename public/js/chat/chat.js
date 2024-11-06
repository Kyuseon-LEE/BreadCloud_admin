$(document).ready(function() {
    const socket = io('http://localhost:4000');

    // 서버로부터 수신한 메시지를 화면에 표시
    socket.on('chat message', (msg) => {
        const messageText = typeof msg === 'object' 
            ? Object.entries(msg).map(([key, value]) => `${key}: ${value}`).join(', ')
            : msg;
            console.log("msg:", msg)
        $('#messages').append(`<div>${messageText}</div>`);
        $('#messages').scrollTop($('#messages')[0].scrollHeight);
    });

    // 메시지 전송 예시
    $('#send-button').click(function() {
        const message = $('#message-input').val();
        if (message) {
            socket.emit('chat message', message); // 메시지를 서버로 전송
            $('#message-input').val(''); // 입력 필드 초기화
        }
    });

    // 채팅방 목록에서 클릭한 채팅방을 선택하는 함수
    function selectRoom(roomName) {
        $('#room-title').text(`채팅방: ${roomName}`);
        $('#messages').empty(); 
    }

    // 메시지 전송
    $('#send-button').click(function() {
        const message = $('#message-input').val();
        if (message) {
            socket.emit('chat message', message);
            $('#message-input').val('');
        }
    });
    
});
