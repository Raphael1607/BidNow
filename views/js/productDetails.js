let productId;

$(async function () {
  const urlParams = new URLSearchParams(window.location.search);
  productId = urlParams.get("id");

  if (!productId) {
    $("#productDetails").append("<p>Invalid product ID</p>");
    return;
  }

  // Load product details
  let response = await fetch(`/api/products/${productId}`);
  if (response.ok) {
    let p = await response.json();

    $("#productDetails").append(`
      <article> 
      <img src="${p.image}" width="200"><br>
        <h2>${p.name}</h2>
        <div id="productInfo"> 
       
          Category: ${p.category}<br>
          Starting Bid: $${p.startingBid}<br>
          <span id="statusLine">Status: ${p.status}<br></span>
          Seller: ${p.sellerName}<br>
         
          End Date: ${p.endDate}<br>
          End Time: ${p.endTime}
        </div><br>
      </article>
    `);

    if (p.status === "open" && sessionStorage.token) {
      let now = new Date();
      let deadline = new Date(`${p.endDate}T${p.endTime}`);

      if (now < deadline) {
        $("#placeBidSection").append(`
          <h3>Place Your Bid</h3>
          <form id="bidForm">
            <input type="number" name="amount" required>
            <button type="submit">Submit Bid</button>
          </form>
          <div id="bidStatus"></div>
        `);

        $("#bidForm").on("submit", placeBid);
      } else {
        $("#placeBidSection").append("<p><b>Bidding time is over for this product.</b></p>");
      }

      //  Auto-check every 10 seconds if the auction has ended
      let timerInterval = setInterval(function () {
        let current = new Date();
        if (current >= deadline) {
          clearInterval(timerInterval);

          $("#placeBidSection").empty().append("<p><b>Bidding time is over for this product.</b></p>");
          loadWinner();
         setTimeout(refreshStatusLine, 1000);//  update status live from backend
        }
      }, 10000);
    }

    if (p.status === "closed") {
      loadWinner();
    }

    loadBidStats();

    const socket = io();
    socket.on("new-bid", function (data) {
      if (data.productId === productId) {
        loadBidStats();
      }
    });

  } else {
    let err = await response.json();
    $("#productDetails").append(`<p>${err.message}</p>`);
  }
});

async function placeBid(e) {
  e.preventDefault();

  let data = new FormData(e.target);
  let bidEntry = Object.fromEntries(data.entries());
  bidEntry.product_id = productId;

  let response = await fetch(`/api/bids?token=${sessionStorage.token}`, {
    method: "POST",
    body: JSON.stringify(bidEntry),
    headers: {
      "Content-Type": "application/json"
    }
  });

  if (response.ok) {
    let data = await response.json();
    $("#bidStatus").text(data.message);
  } else {
    let err = await response.json();
    $("#bidStatus").text(err.message);
  }
}

async function loadBidStats() {
  $("#bidStats").empty();
  let res = await fetch(`/api/products/${productId}/bid-stats`);
  if (res.ok) {
    let stats = await res.json();
    $("#bidStats").append(`
      <h3>Bid Stats</h3>
      Highest Bid: $${stats.highestBid}<br>
      Total Bids: ${stats.totalBids}<br><br>
    `);
  }
}

async function loadWinner() {
  let res = await fetch(`/api/products/${productId}/winner`);
  if (res.ok) {
    let data = await res.json();
    $("#auctionResult").append(`
      <h3>Auction Result</h3>
      Winner: ${data.winnerName}<br>
      Winning Bid: $${data.winningBidAmount}<br><br>
    `);
  }
}

async function refreshStatusLine() {
  let response = await fetch(`/api/products/${productId}`);
  if (response.ok) {
    let data = await response.json();
    $("#statusLine").html(`Status: ${data.status}<br>`);
  }
}
