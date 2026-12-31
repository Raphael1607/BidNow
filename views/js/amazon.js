$(async function () {
  $("#searchForm").on("submit", searchAmazon);

  // Load default best sellers
  let response = await fetch("/api/amazon/search?q=best%20sellers");
  $(".products").empty();

  if (response.ok) {
    let data = await response.json();
    // console.log( data);

    if (data && data.data && data.data.products.length > 0) {
      data.data.products.forEach(function (product) {
        $(".products").append(`
          <article>
            <img src="${product.product_photo}" alt="${product.product_title}">
            <h2>${product.product_title}</h2>

            <div class="product-info">
              <p class="product-price">Price: ${product.product_price || "N/A"}</p>
              <p class="product-rating">Rating: ${product.product_star_rating || "N/A"}</p>
            </div>
            <a href="${product.product_url}" target="_blank">View on Amazon</a>
          </article>
        `);
      });
    } else {
      $(".products").append("<p>No products found</p>");
    }
  } else {
    let err = await response.json();
    console.log(err.message);
  }
});

async function searchAmazon(e) {
  e.preventDefault();
  let data = new FormData(e.target);
  let searchTerm = data.get("q");

  let response = await fetch(`/api/amazon/search?q=${encodeURIComponent(searchTerm)}`);
  $(".products").empty();

  if (response.ok) {
    let data = await response.json();
    // console.log("Search API response:", data);

    if (data && data.data && data.data.products.length > 0) {
      data.data.products.forEach(function (product) {
        $(".products").append(`
          <article>
            <img src="${product.product_photo}" alt="${product.product_title}">
            <h2>${product.product_title}</h2>

            <div class="product-info">
              <p class="product-price">Price: ${product.product_price || "N/A"}</p>
              <p class="product-rating">Rating: ${product.product_star_rating || "N/A"}</p>
            </div>
            <a href="${product.product_url}" target="_blank">View on Amazon</a>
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
