$(async function () {
     $("#searchForm").on("submit", searchEvent);
    let response = await fetch("/api/products");

    if (response.ok) {
        let data = await response.json();

      data.forEach(function (product) {
    $(".products").append(`
        <article>
         <img src="${product.image}" alt="${product.name}" width="200" style="border-radius: 10px;"><br>
            <h2>${product.name}</h2>
            <div>
                Category: ${product.category}<br>
                Starting Bid: $${product.startingBid}<br>
               Status: <span class="status-badge ${product.status}">${product.status}</span><br>

                Seller: ${product.seller}<br>
                Winner: ${product.winner}<br>
            </div><br>
            <a href="productDetails.html?id=${product._id}">View Details</a>
        </article>  
    `);
});

    } else {
        let err = await response.json();
        console.log(err.message);
    }
});

async function searchEvent(e) {
  e.preventDefault();

  let data = new FormData(e.target);
  let searchEntries = Object.fromEntries(data.entries());

  let response = await fetch("/api/search", {
    method: "post",
    body: JSON.stringify(searchEntries),
    headers: {
      'Content-Type': 'application/json'
    }
  });

  if (response.ok) {
    let data = await response.json();
    $(".products").empty();

    if (data.length > 0) {
      data.forEach(function (product) {
        $(".products").append(`
          <article>
           <img src="${product.image}" alt="${product.name}" width="200" style="border-radius: 10px;"><br>
            <h2>${product.name}</h2>
            <div>
              Category: ${product.category}<br>
              End: ${product.endDate} ${product.endTime}<br>
              Starting Bid: $${product.startingBid}<br>
            Status: <span class="status-badge ${product.status}">${product.status}</span><br>

              Seller: ${product.sellerName}<br>
              Winner: ${product.winnerName}<br>
              Winning Bid: $${product.winningBidAmount}<br>
            </div><br>
     <a href="productDetails.html?id=${product._id}">View Details</a>
          </article>
        `);
      });
    } else {
      $(".products").append("<p>No search results</p>");
    }

  } else {
    let err = await response.json();
    console.log(err.message);
  }
}

