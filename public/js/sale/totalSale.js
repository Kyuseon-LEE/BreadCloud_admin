$( document ).ready(function() {
    console.log("Document read ready()");

    getTotalSaleData();
    getMemberCount();
    getSaledataFromGender();
    getTotalsaleFromCategory();
    
  });


  function getTotalSaleData () {
    axios.post('/sale/getTotalSaleData')
    .then(response => {
        let total_quantity = parseInt(response.data.result[0].TOTAL_QUANTITY, 10);
        let total_price = parseInt(response.data.result[0].TOTAL_PRICE, 10);

        $('.amount').text(total_quantity + " 건");
        $('.price').text(total_price.toLocaleString() + " 원");
    })
    .catch(error => {
        console.log("[getTotalSaleData] 통신실패", error);
    })
  }

  function getMemberCount () {
    axios.post('/sale/getMemberCount')
    .then(response =>{
        let memberCount = response.data[0].COUNT;
        $('.member').text(memberCount + '명')
    })
    .catch(error => {
        console.log("[getMemberCount] 통신실패", error);
    });
 }

  function getSaledataFromGender () {
    axios.post('/sale/getSaledataFromGender')
    .then(response => {
        
    })
    .catch(err => {
        console.log("[getSaledataFromGender] 통신실패", err);
    });
  }

  function getTotalsaleFromCategory () {
    axios.post('/sale/getTotalsaleFromCategory')
    .then(response => {

    })
    .catch(err => {
        console.log("[getTotalsaleFromCategory] 통신실패", err);
    })
  }