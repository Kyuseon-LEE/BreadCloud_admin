$(document).ready(function() {
    getChatRooms();
    
    // 채팅방 클릭 이벤트 설정
    $(document).on('click', '.chat-room', function() {
        let chatRoomId = $(this).data('room-id');
        console.log(`${chatRoomId}방에 입장하였습니다.", chatRoomId`)
        openChatWindow(chatRoomId);
    });
});


// 채팅방 가져오기
function getChatRooms() {
    console.log("getChatRooms");

    axios.post('/chat/getChatRooms')
    .then(response => {
        console.log("[getChatRooms] 채팅방 리스트를 성공적으로 불러왔습니다.");
        let chatRooms = response.data.list; 
        console.log("chatRooms:", chatRooms);
        
        renderRooms(chatRooms);
    })
    .catch(err => {
        console.log("[getChatRooms] axios 통신에 오류가 발생했습니다.");
    });
}

// 채팅방 리스트 렌더링 함수
function renderRooms(chatRooms) {
    console.log("renderRooms()");

    let roomContainer = $('.rooms');

    chatRooms.forEach(room => {
        let roomDiv = $('<div>').addClass('chat-room').attr('data-room-id', room.CH_ROOM_ID);
        console.log('room', room.CH_ROOM_ID);

        let roomName = $('<div>').addClass('room-name').text(room.CH_ROOM_ID);
        
        let roomStatus = $('<div>')
            .addClass('room-status')
            .text(room.isRead ? '읽음' : '읽지 않음');

        roomDiv.append(roomName, roomStatus);
        roomContainer.append(roomDiv);
    });
}

// 채팅방을 클릭하면 새로운 창을 열어 소켓 연결을 시작하는 함수
function openChatWindow(chatRoomId) {
    // 3000번 포트로 채팅방 ID를 쿼리 파라미터로 전달하여 새 창을 엽니다.
    let chatUrl = `/chat/chatRoom?chatRoomId=${chatRoomId}`;

    window.open(chatUrl, '_blank', 'width=600,height=600');
}
