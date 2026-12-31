# WAD Project

**Name**: Raphael Goh  
**Module Group**: EGL 301

---

## 1. Project Title

**BidNow – A Smart Bidding Platform for E-commerce Auctions**  
An online platform that allows users to list products, place bids, and view retail market trends using live data. The system simulates real-world auction behavior and enables sellers to set biding minimum based of retail trend of the product
---

## 2. Key Features

### Core Features

1. Login – `POST /api/users/login`

2. Logout – `GET /api/users/logout`


#### Products

3. View all product listings – `GET /api/products`
Retrieves every product listed in the system.

4. View individual product details – `GET /api/products/:id`
Fetches full details of a specific product using its ID.

5. Add new product listings – `POST /api/products`
Allows a seller to list a new product for auction, including setting starting bid and end time.
Supports image upload via multipart/form-data.

6. Update product information – `PUT /api/products/:id`
Modifies an existing product's details (e.g., name, price, category).
Products cannot be updated if bids have already been placed.
Only the seller who listed the product can update it.

7. Delete product listings – `DELETE /api/products/:id`
Removes a product from the database permanently.
Only the seller who listed the product can delete it.

8. Search products by name or category – `POST /api/search`
Allows users to search for products based on name or category using a keyword.

9. Get products listed by the logged-in seller – `GET /api/products/seller`
Retrieves all products listed by the authenticated seller.

#### Bidding

10. Place a bid on a product – `POST /api/bids`
Allows users to place a bid on an open product.
Bids must meet or exceed the product's starting bid.
Bids must be higher than the current highest bid.
Bids are rejected if the auction has ended or the user is the seller.

11. Get bid statistics for a product – `GET /api/products/:id/bid-stats`
Returns the highest bid, total number of bids, and bid history for a product.

12. Get all bids made by the logged-in user – `GET /api/bids/history`
Retrieves the most recent bid for each product the user has participated in.
Uses token-based authentication.

13. Get winning bid after auction ends – `GET /api/products/:id/winner`
Determines the highest bid once the auction is over, updates the product with the winner, and closes the auction.

#### Users

14. Create a user (register) – `POST /api/users`
Adds a new user (either a buyer or seller) to the system.

15. Get logged-in user's profile – `GET /api/users/me`
Retrieves profile information for the currently logged-in user.

16. Update user profile – `PUT /api/users/:id`
Modifies an existing user's details (e.g., name, password).
Only the logged-in user can update their own account.

17. Delete user profile – `DELETE /api/users/:id`
Removes a user from the database permanently.
Only the logged-in user can delete their own account.

#### External API

18. Search Amazon products (external API) – `GET /api/amazon/search`
Retrieves product data from Amazon's real-time search API, used for bid suggestions and product discovery.



 ### Not Used in Part 2
`DELETE /api/bids/by-product/:id`
Removes all bids associated with a specific product.(would not be fair to biders so i removed it)

`GET /api/users/:id/bids`
Retrieves all bids placed by a specific user. Replaced in Part 2 by `GET /api/bids/history.`

`GET /api/products/category/:value`
Returns products that match a given category. Searching now handled via `POST /api/search` which include serach by name and category already

`GET /api/users`
Retrieves a list of all users in the system.(Not applicable)

`GET /api/retailtrends`
Returns all dummy retail trend data.(Not applicable)

`POST /api/retailtrends/search`
Searches retail trend data by month or sector.(Not applicable)



### Collections used:  
- `users` – stores user accounts 
- `products` – stores product auction listings  
- `bids` – stores bids on products  
- `retailtrends` – used to store and display retail index data  (has be removed from part2)




### Part 2 – Advanced Features
1. Auto-close auctions using moment
Uses time-based validation to prevent late bids and automatically close auctions when the end date and time are reached.

2. Real-time bidding updates with Socket.IO
Sends instant bid updates to all connected users without requiring a page refresh.

3. Product image uploads with Multer
Allows sellers to upload and store images for their product listings.Allow user to view the product that they are biding on

4. Smart starting-bid suggestion from Amazon API
Fetches live product prices from Amazon and suggests the most common price as the starting bid.

5. Price comparison with Amazon data
Lets users compare Amazon prices with current bids to decide realistic starting bids or competitive bid amounts.

6.  uses .env keeps things like API keys and settings in a safe place instead of hardcoding them in the code.



## Joined Relationships
1. Each product is linked to a seller.
The product stores the user ID of the seller who created or listed the product. This seller user ID comes from the users collection.


2. Each product is also linked to a winner.
When the auction ends, the product stores the user ID of the person who placed the highest bid. This winning user ID also comes from the users collection.

3. Each bid is linked to a product.
The bid stores the ID of the product that the bid was placed on. This product ID comes from the products collection.

4. Each bid is linked to the user who placed it.
The bid stores the user ID of the person who placed the bid. This user ID comes from the users collection.



---

## 3. External APIs

1. **Real-Time Amazon Data API**

-Fetches live Amazon product data including title, price, and image
-Used to suggest a realistic starting bid and compare auction prices with current Amazon market prices
https://rapidapi.com/letscrape-6bRBa3QguO5/api/real-time-amazon-data


---

## 4. External Node Modules

1. **moment**  
   - Compares current time with auction end date/time
   - Helps determine if bidding is still allowed for a product

2. **multer**  
   - Handles multipart/form-data for uploading product images

3. **axios**
   - Sends HTTP requests to the Real-Time Amazon Data API

4. **dotenv**
   - Manages sensitive configuration such as API keys
   - Keeps environment variables out of source code

5. **socket.io**
   - Sends and receives real-time bid updates between server and clients
---



## 5. References

  1. API documentation https://documenter.getpostman.com/view/44940507/2sB2x3nDSN



- Moment.js: https://momentjs.com/  
- Socket.IO: https://socket.io/
- Multer: https://github.com/expressjs/multer
- Axios: https://axios-http.com/
- dotenv: https://github.com/motdotla/dotenv

---

**Note**:  
This repository includes a `.gitignore` file that prevents `node_modules` and other unnecessary files from being committed. Do not remove it, as it ensures proper version control hygiene and keeps the repo size small.
