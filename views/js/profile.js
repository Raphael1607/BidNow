$(async function () {
  let token = sessionStorage.token;

  let response = await fetch("/api/users/me?token=" + token);
  if (!response.ok) {
    let err = await response.json();
    $(".profile").append(`<p>${err.message}</p>`);
    return;
  }

  let data = await response.json();

  // Fetch bid + product counts
  let bidCount = 0;
  let bidRes = await fetch("/api/bids/history?token=" + token);
  if (bidRes.ok) {
    let bids = await bidRes.json();
    bidCount = bids.length;
  }

  let productCount = 0;
  let prodRes = await fetch("/api/products/seller?token=" + token);
  if (prodRes.ok) {
    let products = await prodRes.json();
    productCount = products.length;
  }

 
  $(".profile").append(`
    <article>
      <h2>${data.name}</h2>
      <div>
        User ID: ${data.user_id}<br>
        Total Products Listed: ${productCount}<br>
        Total Bids Placed: ${bidCount}
      </div><br>
      <a href="/editProfile.html">Edit Profile</a>
    </article>
  `);
});
