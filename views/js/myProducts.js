
$(async function () {
  let response = await fetch("/api/products/seller?token=" + sessionStorage.token);

  if (response.ok) {
    let data = await response.json();

    if (data.length === 0) {
      $(".products").append("<p>You haven't listed any products yet.</p>");
      return;
    }

    data.forEach(function (product) {
      $(".products").append(`
        <article>
        <img src="${product.image}" alt="${product.name}" />
          <h2>${product.name}</h2>
          <div>
            Category: ${product.category}<br>
            Starting Bid: $${product.startingBid}<br>
            Status: ${product.status}<br>
            EndDate: ${product.endDate}<br>
            EndTime:${product.endTime}<br>
            
          <a href="/editProduct.html?id=${product._id}" class="edit-button">Edit</a>
          </div><br>
        </article>  
      `);
    });
  } else {
    let err = await response.json();
    $("#statusMessage").text(err.message);
  }
});


