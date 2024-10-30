const filters = {};

$(document).ready(function () {
    console.log('document is ready');

    initEvents()

});

const initEvents = async () => {
    await getDefaultList();

    $('.sort-option').each(function () {
        $(this).on('click', async function (e) {
            e.preventDefault();

            const [key, value] = $(this).data('filter').split(":");
            filters[key] = value;

            const queryString = new URLSearchParams(filters).toString();
            try {
                const response = await axios.get(`/product/sorted_list?${queryString}`);
                const data = response.data;
                if (data !== 'DB_ERROR') {
                    updateTable(data);
                }
                else {
                    alert('데이터를 불러오는중 오류가 발생했습니다.');
                }

            } catch (error) {
                console.error("Error fetching sorted data:", error);
            }
        });
    });

}

const getDefaultList = async () => {
    console.log('getDefaultList()');
    try {
        const response = await axios.get(`/product/default_list`);
        let data = response.data;
        console.log('data==>', data);
        updateTable(data);
    } catch (error) {
        console.error("Error fetching initial data:", error);
    }
}
    function updateTable(data) {
        const tbody = document.querySelector("table tbody");
        tbody.innerHTML = "";

        data.forEach(item => {
            const row = document.createElement("tr");
            row.innerHTML = `
            <td><input type="checkbox"></td>
            <td>${item.B_NO}</td>
            <td><span class="b_name">${item.B_NAME}</span>
                <img class="b_img" src="${item.B_IMG_NAME1}">
            </td>
            <td>${item.B_PRICE}원</td>
            <td>${new Date(item.B_REG_DATE).toLocaleString()}</td>
            <td>${new Date(item.B_MOD_DATE).toLocaleString()}</td>
            <td>0</td>
            <td>정상</td>
            <td>0</td>
            <td>0</td>
            <td>${item.B_RANK}점</td>
            <td>담기</td>
            <td>${item.B_INVENTORY}개</td>
        `;
            tbody.appendChild(row);
        });
}
