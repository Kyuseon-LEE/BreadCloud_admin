$(document).ready(function() {
    const socket = io('http://localhost:3000', {
        withCredentials: true,
        transports: ['websocket'],
        
    });

    socket.on('newChatRoom', (data) => {
        console.log(data.message);  
        const newRoomId = data.chatRoomId;
        console.log(data);
        console.log('newRoomId', newRoomId);
        
        addNewChatRoomToUI(newRoomId);
    });
    
    getChatRooms();

    // 채팅방 클릭 이벤트 설정
    $(document).on('click', '.chat-room', function() {
        let chatRoomId = $(this).data('room-id');
        console.log(`${chatRoomId}방에 입장하였습니다.`, chatRoomId);
        $(this).css('background-color', '#f8f8f8');
        openChatWindow(chatRoomId);

        // 클릭 시 읽지 않은 메시지 수 초기화
        updateUnreadCount(chatRoomId, 0);  // 클릭 시 해당 채팅방의 메시지를 읽음 처리
    });

    $('#filterSelect').on('change', function () {
        let filter = $(this).val();
        filterChatRoom(filter);
    })

    $('#searchButton').on('click', function () {
        let searchValue = $('#searchInput').val().trim();
        searchChatRooms(searchValue);
    })

    $('#searchInput').on('keypress', function (e) {
        if(e.key === 'Enter') {
            let searchValue = $(this).val().trim();
            searchChatRooms(searchValue);
        }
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
    function renderRooms(chatRooms, append = false) {
        let roomContainer = $('.rooms');
        if (!append) roomContainer.empty(); // append가 false이면 기존 방 목록 초기화

        chatRooms.forEach(room => {
            let roomDiv = $('<div>').addClass('chat-room').attr('data-room-id', room.CH_ROOM_ID);
            let roomName = $('<div>').addClass('room-name').text(room.CH_ROOM_ID + '님의 문의입니다.');
            let roomStatus = $('<div>').addClass('room-status').text(room.isRead ? '읽음' : '읽지 않음');
            let unreadCount = $('<span>').addClass('unread-count').text(room.unreadCount || 0);
            
            roomDiv.append(roomName, roomStatus, unreadCount);
            roomContainer.append(roomDiv);
        });
    }

// 채팅방을 클릭하면 새로운 창을 열어 소켓 연결을 시작하는 함수
function openChatWindow(chatRoomId) {
    let chatUrl = `/chat/chatRoom?chatRoomId=${chatRoomId}`;
    window.open(chatUrl, '_blank', 'width=500,height=600');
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
        console.log("[getUnreadCount] axios통신에 성공했습니다");
        let unreadCount = response.data.unreadCount || 0;
        // 읽지 않은 메시지 수를 해당 채팅방에 업데이트
        let chatRoom = $(`[data-room-id='${chatRoomId}']`);
        chatRoom.find('.unread-count').text(unreadCount);  // 메시지 수 업데이트
        if (unreadCount === 0) {
            chatRoom.find('.room-status').text('읽음');  // 읽지 않은 메시지가 0이면 상태 변경
        }
    })
    .catch(err => {
        console.log("[getUnreadCount] axios통신에 실패했습니다");
    });
}

//필터링
function filterChatRoom (filter) {
    $('.chat-room').each(function () {
        let isRead = $(this).find('.room-status').text() === '읽음';

        if(filter === '전체') {
            $(this).show();
        } else if(filter === '읽음' && isRead) {
            $(this).show()
        } else if(filter ==='읽지않음' && !isRead) {
            $(this).show();
        } else {
            $(this).hide();
        }
    })
}


//검색
// 검색 함수
function searchChatRooms(searchValue) {
    console.log("searchChatRooms()");

    $('.chat-room').each(function() {
        let chatRoomId = $(this).data('room-id').toString();

        if (searchValue === "" || chatRoomId.includes(searchValue)) {
            $(this).show();
        } else {
            $(this).hide();
        }
    });
}

 // 읽지 않은 메시지 수 업데이트 UI 반영
function updateUnreadUI(chatRoomId, count) {
    let chatRoom = $(`[data-room-id='${chatRoomId}']`);
    chatRoom.find('.unread-count').text(count);  // 읽지 않은 메시지 수 반영
    chatRoom.find('.room-status').text(count === 0 ? '읽음' : '읽지 않음');  // 상태 변경
}


function addNewChatRoomToUI(roomId) {
    const roomContainer = document.querySelector('.rooms');
    
    if (!roomContainer) {
        console.error('채팅방 리스트를 담을 요소를 찾을 수 없습니다.');
        return; // 요소가 없으면 함수 종료
    }

    // 이미 채팅방이 존재하는지 확인
    let existingRoom = roomContainer.querySelector(`[data-room-id="${roomId}"]`);

    if (existingRoom) {
        // 채팅방이 존재하면 읽지 않음 카운트를 증가시킴
        const unreadCount = existingRoom.querySelector('.unread-count');
        unreadCount.textContent = parseInt(unreadCount.textContent) + 1; // 읽지 않은 메시지 카운트 증가
        const roomStatus = existingRoom.querySelector('.room-status');
        roomStatus.textContent = '읽지 않음';  // 읽지 않은 상태로 업데이트
        existingRoom.style.backgroundColor = 'skyblue';
        return; // 채팅방을 새로 생성하지 않고 함수 종료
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
    roomStatus.textContent = '읽지 않음';  // 기본 상태 설정
    
    const unreadCount = document.createElement('span');
    unreadCount.classList.add('unread-count');
    unreadCount.textContent = '0';  // 기본 읽지 않은 메시지 수

    newRoomElement.append(roomName, roomStatus, unreadCount);
    roomContainer.prepend(newRoomElement);  // 새로운 채팅방을 목록의 맨 앞에 추가
}
