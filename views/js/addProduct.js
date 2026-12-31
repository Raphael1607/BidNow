$(function () {
  $("#addProductForm").on("submit", addProduct);
  $("#productName").on("blur", suggestBid); // When user finishes typing name rub suggetsbid fucntion
});

async function addProduct(e) {
  e.preventDefault();

  let formData = new FormData(e.target);

  let response = await fetch("/api/products?token=" + sessionStorage.token, {
    method: "POST",
    body: formData
  });

  if (response.ok) {
    let res = await response.json();
    $("#statusMessage").text(res.message);
  } else {
    let err = await response.json();
    $("#statusMessage").text(err.message);
  }
}


async function suggestBid() {
  let productName = $("#productName").val();
  if (!productName) return;

  productName = productName.trim();

  let response = await fetch("/api/amazon/search?q=" + encodeURIComponent(productName));
  if (!response.ok) return;

  let data = await response.json();
  let products = data?.data?.products || [];

  // Extract numeric prices (take the LAST $ in the string if multiple)
  let nums = [];
  for (let i = 0; i < products.length; i++) {
    let priceText = products[i].product_price;
    if (!priceText) continue;

    let matches = priceText.match(/\$[\d,]+(\.\d{1,2})?/g);
    if (matches && matches.length > 0) {
      let last = matches[matches.length - 1];
      let num = parseFloat(last.replace(/[$,]/g, ""));
      if (!isNaN(num)) nums.push(num);
    }
  }

  if (nums.length === 0) return;

  // Sort and find median
  nums.sort(function(a, b) { return a - b; });
  let mid = Math.floor(nums.length / 2);
  let median = nums.length % 2 ? nums[mid] : (nums[mid - 1] + nums[mid]) / 2;

  let roundedMedian = Math.round(median);
  $("#startingBid").val(roundedMedian);
  $("#priceSuggestionNote").text("Suggested bid: $" + roundedMedian);
}




