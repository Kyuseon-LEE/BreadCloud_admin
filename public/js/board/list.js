$(document).ready(function () {
    console.log('DOCUMENT IS READY');

    getBoardList();
})


const getBoardList = () => {
    console.log('getBoardList()');



    axios.get('/board/get_boards')
        .then(res => {
            let data = res.data.boards
            appendList(data);
        })
        .catch(err => {
            console.log(err);
        });

}

const appendList = (boards) => {
    console.log('appendList()');

    for (let i = 0; boards.length > i; i++) {
        $('table tbody').append
        (`<tr>
            <td>${boards[i].BD_NO}</td>
            <td><a href="/board/detail?bd_no=${boards[i].BD_NO}">${boards[i].BD_PREFIX} ${boards[i].BD_TITLE}</a></td>
            <td>${boards[i].BD_OWNER}</td>
            <td>${new Date(boards[i].BD_REG_DATE).toLocaleString()}</td>
            <td>${new Date(boards[i].BD_MOD_DATE).toLocaleString()}</td>
        </tr>`);
    }
}