$(document).ready(function() {

    const socket = io('http://localhost:3000', {
        withCredentials: true,
        transports: ['websocket'],
        
    });

    // 룸에 참여/알럿기능 시작
    socket.emit('joinroom', 'chatchatRoom');
    socket.on('count',  (data) => {
        const newRoomId = data.chatRoomId;
        addNewChatRoomToUI(newRoomId);
        incrementUnreadCount(data);
    });
    socket.on('newChatRoom', (data) => {
        const newRoomId = data.chatRoomId;
        console.log("새로운방 수신!!", newRoomId);
        addNewChatRoomToUI(newRoomId);
        incrementUnreadCount(data);
        saveRoomColor(newRoomId, 'skyblue');
        getRoomColor(newRoomId);
    })
    
    socket.emit('joinroom', 'chatchatRoom');    
    getChatRooms();

    // 채팅방 클릭 이벤트 설정
    $(document).on('click', '.chat-room', function() {
        console.log("확인")
        let chatRoomId = $(this).data('room-id');
        $(this).css('background-color', '#f8f8f8');
        openChatWindow(chatRoomId);
        updateUnreadCount(chatRoomId, 0);  // 클릭 시 해당 채팅방의 메시지를 읽음 처리
        updateRoomColorAgain(chatRoomId, '#f8f8f8');
    });

    // 실시간으로 unread-count를 증가시키는 함수
    function incrementUnreadCount(data) {
        if (data.a_id === undefined) {
            let chatRoom = $(`[data-room-id='${data.chatRoomId}']`);  
            let unreadCountElement = chatRoom.find('.unread-count');
            let currentCount = parseInt(unreadCountElement.text(), 10) || 0;
            unreadCountElement.text(currentCount + 1);
            chatRoom.find('.room-status').text('읽지않음');
        }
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

    //삭제 이벤트

    $('#delete_btn').on('click', function() {
        // 선택된 체크박스들을 모두 찾음
        let selectedRooms = $('.room-checkbox:checked');

        if (selectedRooms.length === 0) {
            alert('삭제할 채팅방을 선택해 주세요.');
            return;
        }

        // 선택된 채팅방 ID 목록
        let selectedRoomIds = [];
        selectedRooms.each(function() {
            let roomId = $(this).attr('data-room-id');
            selectedRoomIds.push(roomId);
        });

        axios.post('/chat/deleteRooms', selectedRoomIds)
        .then(response => {
            console.log("response succsess");
            window.location.reload();
        })
        .catch(err => {
            console.log("response failed",err);
        });
    
    });
      
});


// 채팅방 가져오기
function getChatRooms() {
    axios.post('/chat/getChatRooms')
    .then(response => {
        let chatRooms = response.data.list;
        console.log("chatRooms:", chatRooms);
        
        renderRooms(chatRooms);
        // 각 채팅방의 읽지 않은 메시지 수를 가져오기
        chatRooms.forEach(room => {
            getUnreadCount(room.CH_ROOM_ID);
        });

        // 각 채팅방의 색상을 설정
        chatRooms.forEach(room => {
            getRoomColor(room.CH_ROOM_ID); // 각 채팅방의 ID로 색상을 가져와 적용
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

        // 체크박스 추가
        let roomCheckbox = $('<input>')
            .attr('type', 'checkbox')
            .addClass('room-checkbox')
            .attr('data-room-id', room.CH_ROOM_ID)
            .on('click', function(event) {
                event.stopPropagation(); 
            });

        // 채팅방 이름
        let roomName = $('<div>').addClass('room-name').text(room.CH_ROOM_ID + '님의 문의입니다.');

        // 채팅방 상태 (읽음/읽지않음)
        let roomStatus = $('<div>')
            .addClass('room-status')
            .text(room.isRead ? '읽음' : '읽지않음'); 

        // 읽지 않은 메시지 수 표시
        let unreadCount = $('<span>')
            .addClass('unread-count')
            .text(room.unreadCount || 0); 

        // 채팅방에 요소들 추가 (체크박스를 왼쪽에 추가)
        roomDiv.append(roomCheckbox, roomName, roomStatus, unreadCount);
        roomContainer.append(roomDiv);  // 채팅방 목록에 채팅방 추가

        // 읽지않음 상태일 경우 saveRoomColor()와 getRoomColor() 호출
        // if (!room.isRead) {
        //     let color = 'skyblue'
        //     saveRoomColor(room.CH_ROOM_ID, color);  // 채팅방 색상 저장
        //     getRoomColor(room.CH_ROOM_ID);   // 채팅방 색상 가져오기
        // } 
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
        let unreadCount = response.data.unreadCount;

        let chatRoom = $(`[data-room-id='${chatRoomId}']`);
        chatRoom.find('.unread-count').text(unreadCount);  

        if (unreadCount === 0) {
            chatRoom.find('.room-status').text('읽음');
            updateRoomColorAgain(chatRoomId, '#f8f8f8'); // 읽음일 경우 색상 설정
        } else {
            chatRoom.find('.room-status').text('읽지않음');
            saveRoomColor(chatRoomId, 'skyblue'); // 읽지 않음일 경우 색상 설정
        }
    })
    .catch(err => {
        console.log("[getUnreadCount] axios 통신에 실패했습니다", err);
    });
}



function addNewChatRoomToUI(roomId) {
    const roomContainer = document.querySelector('.rooms');
    console.log("roomId", roomId);

    // 이미 채팅방이 존재하는지 확인
    let existingRoom = roomContainer.querySelector(`[data-room-id="${roomId}"]`);

    if (existingRoom) {
        existingRoom.style.backgroundColor = 'skyblue';  // 기존 채팅방이 있으면 기본 색으로 변경
        return; 
    }

    // 채팅방이 존재하지 않으면 새 채팅방을 생성
    const newRoomElement = document.createElement('div');
    newRoomElement.classList.add('chat-room');
    newRoomElement.setAttribute('data-room-id', roomId);
    newRoomElement.style.backgroundColor = 'skyblue';  // 기본 색상

    // 체크박스 생성
    const roomCheckbox = document.createElement('input');
    roomCheckbox.setAttribute('type', 'checkbox');
    roomCheckbox.classList.add('room-checkbox');
    roomCheckbox.setAttribute('data-room-id', roomId);

    // 채팅방 이름
    const roomName = document.createElement('div');
    roomName.classList.add('room-name');
    roomName.textContent = `${roomId}님의 문의입니다.`;  // 채팅방 이름 (예시로 roomId 사용)
    
    // 채팅방 상태
    const roomStatus = document.createElement('div');
    roomStatus.classList.add('room-status');
    roomStatus.textContent = '읽지 않음';
    
    // 읽지 않은 메시지 수
    const unreadCount = document.createElement('span');
    unreadCount.classList.add('unread-count');
    unreadCount.textContent = '0';  

    // 새 채팅방을 UI에 추가
    newRoomElement.appendChild(roomCheckbox);
    newRoomElement.appendChild(roomName);
    newRoomElement.appendChild(roomStatus);
    newRoomElement.appendChild(unreadCount);

    // roomContainer에 추가
    roomContainer.appendChild(newRoomElement);

    // 채팅방 색상 저장
    let newColor = 'skyblue';
    saveRoomColor(roomId, newColor);
    getRoomColor(roomId);
}

function saveRoomColor(roomId, newColor) {
    axios.post('/chat/saveRoomColor', { roomId, color: newColor })
        .then(res => console.log("성공"))
        .catch(err => console.log("실패", err));
}

function getRoomColor(roomId) {
    console.log("getRoomColor()");
    axios.post(`/chat/getRoomColor`, { roomId })
        .then(res => {
            const color = res.data[0].CH_ROOM_COLOR;
            let room = $(`[data-room-id='${roomId}']`);
            if (room.length > 0) {  
                room.css('background-color', color);
            } else {
                console.log("room 요소가 존재하지 않습니다.");
            }
        })
        .catch(err => console.log("실패", err));
}

function updateRoomColorAgain (chatRoomId) {
    let color = '#f8f8f8';
    axios.post('/chat/updateRoomColorAgain', {chatRoomId,color})
}
