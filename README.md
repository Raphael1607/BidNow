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
- Automatic updates to the highest bid and total bid count without refreshing.
- Bid history and timestamp tracking.

### Automated Auction Management
- Automatic winner determination based on the highest bid after the auction deadline.
- Prevention of bids below the starting price or current highest bid.
- Prevention of sellers bidding on their own products.
- Restrictions on modifying or deleting listings after bids have been placed.
- Personal bidding history with Ongoing, Won and Lost statuses.

### User Management
- User registration, token-based authentication and profile management.
- Personal statistics for products listed and bids placed.

## Video Demonstrations

### Market Research and Product Creation

Demonstrates Amazon product search, automated starting bid recommendations and the creation of an auction listing.

PASTE_VIDEO_1_URL_HERE

### Real-Time Bidding and Auction Results

Demonstrates live bidding across two user accounts, synchronised bidding statistics and automatic winner determination after the auction deadline.

PASTE_VIDEO_2_URL_HERE

## Application Screenshots

### Product Marketplace

![Homepage](Screenshots/Homepage.webp)

### Product Search

![Product Search](Screenshots/search.webp)

### Seller Dashboard

![Product History](Screenshots/Product_History.webp)

### Bidding History

![Bid History](Screenshots/Bid_History.webp)

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML, CSS, JavaScript, jQuery | Frontend development |
| Node.js, Express.js | Backend and REST API development |
| MongoDB, Mongoose | Database management |
| Socket.IO | Real-time communication |
| Amazon Data API (RapidAPI) | Market research and pricing recommendations |
| Multer | Product image uploads |

*The screenshots and videos use demonstration accounts and sample product listings.*
