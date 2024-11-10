$(document).ready(function() {
    getChatRooms();
    
    // 채팅방 클릭 이벤트 설정
    $(document).on('click', '.chat-room', function() {
        let chatRoomId = $(this).data('room-id');
        console.log(`${chatRoomId}방에 입장하였습니다.`, chatRoomId);
        openChatWindow(chatRoomId);

        // 클릭 시 읽지 않은 메시지 수 초기화
        updateUnreadCount(chatRoomId, 0);  // 클릭 시 해당 채팅방의 메시지를 읽음 처리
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
        // 각 채팅방의 읽지 않은 메시지 수를 가져오기
        chatRooms.forEach(room => {
            getUnreadCount(room.CH_ROOM_ID);
        });
    })
    .catch(err => {
        console.log("[getChatRooms] axios 통신에 오류가 발생했습니다.");
    });
}

// 채팅방 리스트 렌더링 함수
function renderRooms(chatRooms) {
    console.log("renderRooms()");

    let roomContainer = $('.rooms');
    roomContainer.empty(); // 기존 채팅방 리스트를 초기화

    chatRooms.forEach(room => {
        let roomDiv = $('<div>').addClass('chat-room').attr('data-room-id', room.CH_ROOM_ID);
        console.log('room', room.CH_ROOM_ID);

        // 채팅방 이름
        let roomName = $('<div>').addClass('room-name').text(room.CH_ROOM_ID + '님의 문의입니다.');
        
        let roomStatus = $('<div>')
            .addClass('room-status')
            .text(room.isRead ? '모두읽음' : '읽지 않음'); // 서버에서 상태값을 제대로 전달하도록 확인

        // 읽지 않은 메시지 수 표시
        let unreadCount = $('<span>')
            .addClass('unread-count')
            .text(room.unreadCount || 0); // 초기값 0, 이후 서버에서 받은 값으로 업데이트됨

        roomDiv.append(roomName, roomStatus, unreadCount);
        roomContainer.append(roomDiv);
    });
}

// 채팅방을 클릭하면 새로운 창을 열어 소켓 연결을 시작하는 함수
function openChatWindow(chatRoomId) {
    let chatUrl = `/chat/chatRoom?chatRoomId=${chatRoomId}`;
    window.open(chatUrl, '_blank', 'width=600,height=600');
}

// 읽지 않은 메시지 수를 업데이트하는 함수
function updateUnreadCount(chatRoomId, count) {
    axios.post('/chat/updateUnreadCount', { chatRoomId, count })
    .then(response => {
        console.log("[updateUnreadCount] axios통신에 성공했습니다.");
        // 상태 업데이트 후 UI 변경
        let chatRoom = $(`[data-room-id='${chatRoomId}']`);
        chatRoom.find('.unread-count').text(0);  // 읽지 않은 메시지 수 0으로 초기화
        chatRoom.find('.room-status').text('모두읽음');  // 상태를 '읽음'으로 변경
    })
    .catch(err => {
        console.log("[updateUnreadCount] axios통신에 실패했습니다.");
    }); 
}

// 읽지 않은 메시지 수를 가져오는 함수
function getUnreadCount(chatRoomId) {
    axios.post('/chat/getUnreadCount', { chatRoomId })
    .then(response => {
        console.log("[getUnreadCount] axios통신에 성공했습니다");
        let unreadCount = response.data.unreadCount || 0;
        // 읽지 않은 메시지 수를 해당 채팅방에 업데이트
        let chatRoom = $(`[data-room-id='${chatRoomId}']`);
        chatRoom.find('.unread-count').text(unreadCount);  // 메시지 수 업데이트
        if (unreadCount === 0) {
            chatRoom.find('.room-status').text('모두읽음');  // 읽지 않은 메시지가 0이면 상태 변경
        }
    })
    .catch(err => {
        console.log("[getUnreadCount] axios통신에 실패했습니다");
    });
}
