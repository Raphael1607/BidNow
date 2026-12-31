let id;

$(async function () {

    const urlParams = new URLSearchParams(window.location.search);
    id = urlParams.get('id');

   
    let response = await fetch("/api/products/" + id + "?token=" + sessionStorage.token);

    if (response.ok) {
        let data = await response.json();

       
        $("#name").val(data.name);
        $("#category").val(data.category);
        $("#startingBid").val(data.startingBid);
        $("#endDate").val(data.endDate);
        $("#endTime").val(data.endTime);
    } else {
        let err = await response.json();
        alert(err.message);
        history.back(); 
    }


    $("#editProductForm").on("submit", editProduct);
    $("#deleteProductBtn").on("click", deleteProduct);
});


async function editProduct(e) {
    e.preventDefault();

    let data = new FormData(e.target);
    let productUpdates = Object.fromEntries(data.entries());

    let response = await fetch("/api/products/" + id + "?token=" + sessionStorage.token, {
        method: "PUT",
        body: JSON.stringify(productUpdates),
        headers: {
            "Content-Type": "application/json"
        }
    });

    if (response.ok) {
        let data = await response.json();
        $("#statusMessage").text(data.message);
    } else {
        let err = await response.json();
        $("#statusMessage").text(err.message);
    }
}

async function deleteProduct() {
    let confirmed = confirm("Are you sure you want to delete this product?");
    if (!confirmed) return;

    let response = await fetch("/api/products/" + id + "?token=" + sessionStorage.token, {
        method: "DELETE"
    });

    if (response.ok) {
        let data = await response.json();
        alert(data.message);
        location.href = "/"; 
    } else {
        let err = await response.json();
        alert(err.message);
    }
}
