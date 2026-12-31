

$(async function () {
  let response = await fetch("/api/bids/history?token=" + sessionStorage.token);

  if (response.ok) {
    let bids = await response.json();

    for (let b of bids) {
      $("section.bids").append(`
        <article>
      <img src="${b.product.image}" class="bid-image">

          <h3>${b.product.name}</h3>
          <div>
            Category: ${b.product.category}<br>
            Starting Bid: $${b.product.startingBid}<br>
            Your Bid: $${b.amount}<br>
            Bid Time: ${new Date(b.bidTime).toLocaleString()}<br>
            Status: <strong>${b.bidStatus}</strong><br>
          </div>
        </article><br>
      `);
    }

  } else {
    let err = await response.json();
    $("#statusMessage").text(err.message);
  }
});
