$(document).ready(function() {

    const socket = io('http://localhost:3000', {
        withCredentials: true,
        transports: ['websocket'],
        
    });

    socket.on('newChatRoom', (data) => {
        const newRoomId = data.chatRoomId;
        addNewChatRoomToUI(newRoomId);      //새로운 채팅창 파란색으로 업데이트
    });

    socket.on('chat message', (data) => {
        const chatRoomId = data.chatRoomId; // 서버에서 받은 채팅방 ID
        console.log("!!!!!!!!!!!!!!!!!", chatRoomId);
        incrementUnreadCount(chatRoomId);   // 해당 채팅방의 unread count 증가
    });
    
    getChatRooms();

    // 채팅방 클릭 이벤트 설정
    $(document).on('click', '.chat-room', function() {
        let chatRoomId = $(this).data('room-id');
        console.log(`${chatRoomId}방에 입장하였습니다.`, chatRoomId);
        $(this).css('background-color', '#f8f8f8');
        openChatWindow(chatRoomId);
        updateUnreadCount(chatRoomId, 0);  // 클릭 시 해당 채팅방의 메시지를 읽음 처리
    });

    // 실시간으로 unread-count를 증가시키는 함수
    function incrementUnreadCount(chatRoomId) {
        let chatRoom = $(`[data-room-id='${chatRoomId}']`);  // 해당 채팅방 찾기
        let unreadCountElement = chatRoom.find('.unread-count');  // 해당 채팅방의 '읽지 않은 메시지 수' 요소 찾기
        
        // 현재 unread-count 값을 가져와서 1 증가
        let currentCount = parseInt(unreadCountElement.text(), 10) || 0;  // 현재 값이 없으면 0으로 처리
        unreadCountElement.text(currentCount + 1);  // 새로운 값으로 갱신
        
        // 상태를 '읽지않음'으로 표시
        chatRoom.find('.room-status').text('읽지않음');
    }

    // 검색 버튼 클릭 시 검색 적용
    $('#searchBtn').on('click', function() {
        let searchValue = $('#searchInput').val();
        searchChatRooms(searchValue);
    });

    // 검색 함수
    function searchChatRooms(searchValue) {
        $('.chat-room').each(function() {
            let chatRoomId = $(this).data('room-id').toString();
            console.log("chatRoomId", chatRoomId);

            if (searchValue ==="" || chatRoomId.includes(searchValue)) {
                $(this).show();
            } else {
                $(this).hide();
            }
        });
    }

    //필터링 함수호출
    $('#filterSelect').on('change', function() {
        filterChatRoom();
    });

    function filterChatRoom() {
        let selectedFilter = $('#filterSelect').val();  // 선택된 필터값
        $('.chat-room').each(function() {
            let roomStatus = $(this).find('.room-status').text().trim(); // 채팅방의 상태 값 가져오기
            console.log("roomStatus", roomStatus);

            // 필터 조건에 맞는 채팅방만 표시
            if (selectedFilter === '전체') {
                $(this).show();  // 모든 채팅방을 표시
            } else if (selectedFilter === '읽음' && roomStatus === '읽음') {
                $(this).show();  // '읽음' 상태인 채팅방만 표시
            } else if (selectedFilter === '읽지않음' && roomStatus === '읽지않음') {
                $(this).show();  // '읽지않음' 상태인 채팅방만 표시
            } else {
                $(this).hide();  // 조건에 맞지 않으면 숨기기
            }
        });
    }

    // 처음 필터 적용 시 바로 호출
    filterChatRoom();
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
            .text(room.isRead ? '읽음' : '읽지않음'); // 서버에서 상태값을 제대로 전달하도록 확인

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
    window.open(chatUrl, '_blank', 'width=480,height=600');
}

// 읽지 않은 메시지 수를 업데이트하는 함수
function updateUnreadCount(chatRoomId, count) {
    axios.post('/chat/updateUnreadCount', { chatRoomId, count })
    .then(response => {
        console.log("[updateUnreadCount] axios통신에 성공했습니다.");
        // 상태 업데이트 후 UI 변경
        let chatRoom = $(`[data-room-id='${chatRoomId}']`);
        chatRoom.find('.unread-count').text(0);  // 읽지 않은 메시지 수 0으로 초기화
        chatRoom.find('.room-status').text('읽음');  // 상태를 '읽음'으로 변경
    })
    .catch(err => {
        console.log("[updateUnreadCount] axios통신에 실패했습니다.");
    }); 
}


// 읽지 않은 메시지 수를 가져오는 함수
function getUnreadCount(chatRoomId) {
    axios.post('/chat/getUnreadCount', { chatRoomId })
    .then(response => {
        console.log("##### Response from server:", response.data);  // 응답 값 확인

        // 서버에서 반환한 unreadCount 값 추출
        let unreadCount = response.data.unreadCount;

        // 해당 채팅방의 unread-count 요소 찾기
        let chatRoom = $(`[data-room-id='${chatRoomId}']`);
        chatRoom.find('.unread-count').text(unreadCount);  // 메시지 수 업데이트

        // unreadCount가 0이면 '읽음' 상태로 변경
        if (unreadCount === 0) {
            chatRoom.find('.room-status').text('읽음');
        } else {
            chatRoom.find('.room-status').text('읽지않음');
        }

        console.log(`Unread Count for chatRoomId ${chatRoomId}:`, unreadCount);  // 최종 값 확인
    })
    .catch(err => {
        console.log("[getUnreadCount] axios 통신에 실패했습니다", err);
    });
}



function addNewChatRoomToUI(roomId) {
    const roomContainer = document.querySelector('.rooms');

    // 이미 채팅방이 존재하는지 확인
    let existingRoom = roomContainer.querySelector(`[data-room-id="${roomId}"]`);

    if (existingRoom) {
        existingRoom.style.backgroundColor = 'skyblue';
        return; 
    }

    // 채팅방이 존재하지 않으면 새 채팅방을 생성
    const newRoomElement = document.createElement('div');
    newRoomElement.classList.add('chat-room');
    newRoomElement.setAttribute('data-room-id', roomId);
    newRoomElement.style.backgroundColor = 'skyblue';

    const roomName = document.createElement('div');
    roomName.classList.add('room-name');
    roomName.textContent = `${roomId}님의 문의입니다.`;  // 채팅방 이름 (예시로 roomId 사용)
    
    const roomStatus = document.createElement('div');
    roomStatus.classList.add('room-status');
    roomStatus.textContent = '읽지 않음';
    
    const unreadCount = document.createElement('span');
    unreadCount.classList.add('unread-count');
    unreadCount.textContent = '0';  

    newRoomElement.append(roomName, roomStatus, unreadCount);
    roomContainer.prepend(newRoomElement);  // 새로운 채팅방을 목록의 맨 앞에 추가
}
