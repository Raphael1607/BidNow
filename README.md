# BidNow — Real-Time Auction Platform

## Project Overview

Sellers may struggle to determine appropriate starting prices, while buyers need an efficient way to discover products and participate in competitive auctions.

BidNow is a full-stack web application that integrates market-based pricing recommendations, real-time bidding and automated auction management into a single platform.

## Key Features

### Market Research and Pricing

- Amazon product search through an external API.
- Product price and rating comparisons.
- Automated starting bid recommendations calculated using the median price of relevant Amazon search results.

### Product Management

- Product listing creation with descriptions, categories and image uploads.
- Custom starting bids and auction deadlines.
- Product search by name or category.
- Personal listing management with editing and deletion.

### Real-Time Bidding

- Live bidding across multiple connected users using Socket.IO.
- Automatic updates to the highest bid and total bid count without refreshing the page.
- Bid history and timestamp tracking.

### Automated Auction Management

- Winner determination based on the highest bid after the auction deadline.
- Prevention of bids below the starting price or lower than or equal to the current highest bid.
- Prevention of sellers bidding on their own products.
- Prevention of bidding after the auction deadline.
- Restrictions on modifying or deleting listings after bids have been placed.
- Personal bidding history with Ongoing, Won and Lost statuses.

### User Management

- User registration, token-based authentication and profile management.
- Personal statistics for total products listed and bids placed.

## Video Demonstrations

### Market Research and Product Creation

Demonstrates Amazon product search, automated starting bid recommendations and the creation of an auction listing.

[Watch Video Demonstration](Screenshots/Amazon%20search%2B%20create%20product%20to%20sell.mp4)

### Real-Time Bidding and Auction Results

Demonstrates live bidding across two user accounts, synchronised bidding statistics and automatic winner determination after the auction deadline.

[Watch Video Demonstration](Screenshots/Bidding.mp4)

## Application Screenshots

### Product Marketplace

![Homepage](Screenshots/Homepage.png)

### Product Search

![Product Search](Screenshots/search.png)

### Seller Dashboard

![Product History](Screenshots/Product_History.png)

### Bidding History

![Bid History](Screenshots/Bid_History.png)

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML, CSS, JavaScript, jQuery | Frontend development |
| Node.js, Express.js | Backend and REST API development |
| MongoDB, Mongoose | Database management |
| Socket.IO | Real-time communication |
| Real-Time Amazon Data API (RapidAPI) | Market research and pricing recommendations |
| Multer | Product image uploads |
| Moment.js | Auction deadline management |
| Axios | External API requests |
| dotenv | Environment variable management |

---

*The demonstrations use sample product listings and test accounts.*
