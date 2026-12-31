const mongoose = require('mongoose');

const products = require("../models/product.js");

const users = require("../models/user.js");

const Bid = require("../models/bid.js");
const RetailTrend = require("../models/retailTrend.js");
const moment = require('moment');
const axios = require("axios"); 
require("dotenv").config();



let db = {
    async connect() {
        try {
            await mongoose.connect('mongodb://127.0.0.1:27017/BidNowDB');
            return "Connected to MongoDB";
        }
        catch (e) {
            console.log(e.message);
            throw new Error("Error connecting to MongoDB");
        }
    },

 // Add user 
async adduser(name, user_id, password) {
    try {
       
        let existing = await users.findOne({ user_id: user_id });
        if (existing) {
            throw new Error(`User ID '${user_id}' already exists.`);
        }

        await users.create({
            user_id: user_id,
            name: name,
            password: password
        });
        return `User ${name} has been added`;
    }
    catch (e) {
        console.log(e.message);
        throw new Error(e.message); 
    }
},


   


async getAllUsers() {
    try {
        let result = await users.find().select("name user_id");
        if (result.length === 0) throw new Error("No users found.");
        return result;
    }
    catch (e) {
        console.log(e.message);
        throw new Error(e.message);
    }
},




async getUserById(id) {
    try {
        let result = await users.findById(id).select("name user_id");
        if (!result) throw new Error("User not found.");
        return result;
    } catch (e) {
        console.log(e.message);
        throw new Error("Error retrieving user by ID");
    }
},




// update user by ID 
async updateUserById(id, updates) {
    try {
        let result = await users.findByIdAndUpdate(id, updates);
        if (!result) throw new Error("User not found for update.");
        return "User has been updated!";
    }
    catch (e) {
        console.log(e.message);
        throw new Error("Error updating user");
    }
},


    //deleete user by id 
    async deleteUserById(id) {
        try {
            let result = await users.findByIdAndDelete(id);
            if (!result) throw new Error("User not found for deletion.");
            return "User has been deleted!";
        }
        catch (e) {
            console.log(e.message);
            throw new Error(e.message);
        }
    },



async addProduct(name, description, category, image, endDate, endTime, seller_id, startingBid, status) {
    try {
        await products.create({
            name,
            description,
            category,
            image,
            endDate,
            endTime,
            seller_id, 
            startingBid,
            status: status || "open"
        });
        return `Product ${name} has been added`;
    } catch (e) {
        console.log(e.message);
        throw new Error(`Product ${name} was not added.`);
    }
},





// get all products
async getAllProducts() {
    try {
        let result = await products.find()
            .populate('seller_id', ['name', 'user_id']) 
            .populate('winner_id', ['name']);

        if (result.length === 0) throw new Error("No products to retrieve");

        let cleanedResult = [];

        for (let i = 0; i < result.length; i++) {
            let product = result[i];

            cleanedResult.push({
                 _id: product._id,
                name: product.name,
                category: product.category,
                startingBid: product.startingBid,
                status: product.status,
                 image: product.image, 
                seller: product.seller_id?.name || "Unknown",
                winner: product.winner_id?.name || "No winner yet"
            });
        }

        return cleanedResult;
    } catch (e) {
        console.log(e.message);
        throw new Error(e.message);
    }
},







    // get products by category
async getProductsByCategory(category) {
    try {
        let result = await products.find({
            category: { $regex: new RegExp(category, 'i') }
        })
        .populate('seller_id', ['name'])
        .populate('winner_id', ['name']);

        if (result.length === 0) {
            throw new Error("No products found for this category");
        }

        let cleaned = [];
        for (let i = 0; i < result.length; i++) {
            let p = result[i];

            cleaned.push({
                name: p.name,
                description: p.description,
                category: p.category,
                image: p.image,
                endDate: p.endDate,
                endTime: p.endTime,
                startingBid: p.startingBid,
                status: p.status,
                seller: p.seller_id ? p.seller_id.name : "Unknown",
                winner: p.winner_id ? p.winner_id.name : "No winner yet",
                winningBidAmount: p.winningBidAmount || null
            });
        }

        return cleaned;

    } catch (e) {
        console.log(e.message);
        throw new Error(e.message);
    }
}


,







    // get product by ID
async getProductById(id) {
    try {
        let result = await products.findById(id)
            .populate('seller_id', ['name'])     
            .populate('winner_id', ['name']);     
        if (!result) {
            throw new Error("Product not found");
        }

        return {
            name: result.name,
            category: result.category,
            image: result.image,
            description: result.description,
            endDate: result.endDate,
            endTime: result.endTime,
            startingBid: result.startingBid,
            status: result.status,
            sellerName: result.seller_id?.name || "Unknown",
            winnerName: result.winner_id?.name || "No winner yet",
            winningBidAmount: result.winningBidAmount || "-"
        };
    } catch (e) {
        console.log(e.message);
        throw new Error(e.message);
    }
}

,




    // update product by ID
    async updateProductById(id, updates) {
        try {
            let result = await products.findByIdAndUpdate(id, updates);

            if (!result) {
                throw new Error("Unable to find record to update.");
            }

            return "Product has been updated!";
        } catch (e) {
            console.log(e.message);
            throw new Error(e.message);
        }
    },







    // delete product by ID
    async deleteProductById(id) {
        try {
            let result = await products.findByIdAndDelete(id);

            if (!result) {
                throw new Error("Unable to find a product to delete.");
            }



            return "Product has been deleted!";
        } catch (e) {
            console.log(e.message);
            throw new Error(e.message);
        }
    },






    // search product by name or category
  
async searchProducts(query) {
    try {
        let condition = {
            $or: [
                { name: { $regex: query, $options: 'i' } },
                { category: { $regex: query, $options: 'i' } }
            ]
        };

        let result = await products
            .find(condition)
            .populate('seller_id', ['name'])   
            .populate('winner_id', ['name']);  

        if (result.length === 0) {
            throw new Error("No data found");
        }

        let cleanResult = [];

        for (let i = 0; i < result.length; i++) {
            let product = result[i];

            cleanResult.push({
                name: product.name,
                category: product.category,
                image: product.image,
                endDate: product.endDate,
                endTime: product.endTime,
                startingBid: product.startingBid,
                status: product.status,
                sellerName: product.seller_id?.name || "Unknown",
                winnerName: product.winner_id?.name || "No winner yet",
                winningBidAmount: product.winningBidAmount || "-"
            });
        }

        return cleanResult;
    } catch (e) {
        console.log(e.message);
        throw new Error(e.message);
    }
}

,





























    async placeBid(product_id, bidder_id, amount) {
    try {
        let product = await products.findById(product_id);
        if (!product) throw new Error("Product not found");

        if (product.seller_id.equals(bidder_id)) {
            throw new Error("You cannot bid on your own product");
        }

        if (product.status !== "open") {
            throw new Error("Bidding is closed for this product");
        }

      //momnet function to make endtime and date string to a object 
        let deadline = moment(`${product.endDate} ${product.endTime}`, "YYYY-MM-DD HH:mm");
        if (moment().isAfter(deadline)) {
            throw new Error("Bidding time is over for this product.");
        }

        if (amount < product.startingBid) {
            throw new Error(`Bid must be at least ${product.startingBid}`);
        }



//  Check if bid is higher than current highest bid
        let allBids = await Bid.find({ product_id: product_id });
        if (allBids.length > 0) {
            let highest = allBids[0].amount;
            for (let i = 1; i < allBids.length; i++) {
                if (allBids[i].amount > highest) {
                    highest = allBids[i].amount;
                }
            }
            if (amount <= highest) {
                throw new Error(`Your bid must be higher than the current highest bid of $${highest}`);
            }
        }




        let newBid = await Bid.create({
            product_id,
            bidder_id,
            amount
        });

        let populatedBid = await Bid.findById(newBid._id)
            .populate('product_id', ['name'])
            .populate('bidder_id', ['name']);

        return {
            message: "Bid has been placed!",
            productName: populatedBid.product_id.name,
            bidderName: populatedBid.bidder_id.name,
            amount: populatedBid.amount
        };
    } catch (e) {
        console.log(e.message);
        throw new Error(e.message);
    }
}
,

// check if bids have been placed for a product

async hasBids(productId) {
    try {
        let count = await Bid.countDocuments({ product_id: productId });
        return count > 0; // true if bids exist, false if none
    } catch (e) {
        console.log(e.message);
        throw new Error("Error checking bids for product");
    }
},





 // get bid stats for a product (highest bid, total bids, product info, and winner)
async getBidStatsByProductId(id, condition) {
    try {
        let bids = await Bid.find(condition)
            .populate('bidder_id', ['name'])
            .populate('product_id', ['name', 'category', 'startingBid']);

        if (bids.length === 0) {
            throw new Error("No bids found");
        }

        // Calculate highest bid
        let highest = bids[0].amount;
        for (let i = 1; i < bids.length; i++) {
            if (bids[i].amount > highest) {
                highest = bids[i].amount;
            }
        }

        // Clean bid history for UI
        let bidHistory = [];
        for (let i = 0; i < bids.length; i++) {
            let bid = bids[i];
            bidHistory.push({
                amount: bid.amount,
                bidTime: bid.bidTime,
                bidderName: bid.bidder_id.name
            });
        }

        // Get product info and winner
        let product = await products.findById(id).populate('winner_id', ['name']);

        let productInfo = {
            name: bids[0].product_id.name,
            category: bids[0].product_id.category,
            startingBid: bids[0].product_id.startingBid
        };

      let winner = { name: "No winner yet" };
if (product && product.winner_id) {
    winner = { name: product.winner_id.name };
}


        return {
            product: productInfo,
            highestBid: highest,
            totalBids: bids.length,
            bidHistory: bidHistory,
            winner: winner
        };
    } catch (e) {
        console.log(e.message);
        throw new Error(e.message);
    }
},












async getWinningBid(condition) {
  try {
    let bids = await Bid.find(condition).populate('bidder_id', ['name']);
    if (bids.length === 0) {
      return { winnerName: "No bids yet", winningBidAmount: "-" };
    }

    // Check if auction deadline has passed
    let product = await products.findById(bids[0].product_id);
    let deadline = moment(`${product.endDate} ${product.endTime}`, "YYYY-MM-DD HH:mm");
    if (moment().isBefore(deadline)) {
      return {
        winnerName: "Auction still ongoing",
        winningBidAmount: "-"
      };
    }

    // Find highest bid
    let highest = bids[0];
    for (let i = 1; i < bids.length; i++) {
      if (bids[i].amount > highest.amount) {
        highest = bids[i];
      }
    }

    //  Update product with winner, winning amount, and close the auction
    await products.findByIdAndUpdate(highest.product_id, {
      winner_id: highest.bidder_id._id,
      winningBidAmount: highest.amount,
      status: "closed"
    });

    let updated = await products.findById(highest.product_id)
      .populate('winner_id', ['name'])
      .select('winner_id winningBidAmount');

    return {
      winnerName: updated.winner_id?.name || "Unknown",
      winningBidAmount: updated.winningBidAmount
    };
  } catch (e) {
    console.log(e.message);
    throw new Error(e.message);
  }
}




,













// get bids made by a user
async getBidsByUserId(id, condition) {
    try {
        let result = await Bid.find(condition)
            .populate('product_id', ['name', 'category', 'startingBid', 'status', 'winner_id', 'image'])
            .populate('bidder_id', ['name'])
            .sort({ bidTime: -1 }); // newest bids first -1 means decending order

        if (result.length === 0) {
            throw new Error("No bids found for this user.");
        }

        let finalResult = [];
        let seenProducts = [];

        for (let i = 0; i < result.length; i++) {
            let bid = result[i];

            if (seenProducts.includes(bid.product_id._id.toString()) === false) {
                seenProducts.push(bid.product_id._id.toString());

                let bidStatus = "Unknown";
                if (bid.product_id && bid.product_id.status === "open") {
                    bidStatus = "Ongoing";
                } else if (bid.product_id && bid.product_id.status === "closed") {
                    if (
                        bid.product_id.winner_id &&
                        bid.product_id.winner_id.equals(bid.bidder_id._id)
                    ) {
                        bidStatus = "Won";
                    } else {
                        bidStatus = "Lost";
                    }
                }

                finalResult.push({
                    _id: bid._id,
                    amount: bid.amount,
                    bidTime: bid.bidTime,
                    product: {
                        name: bid.product_id.name,
                        category: bid.product_id.category,
                        startingBid: bid.product_id.startingBid,
                        image: bid.product_id.image || ""
                    },
                    bidder: {
                        name: bid.bidder_id.name
                    },
                    bidStatus: bidStatus
                });
            }
        }

        return finalResult;
    } catch (e) {
        console.log(e.message);
        throw new Error(e.message);
    }
},


















    // delete all bids for a given product
    async deleteBidsByProductId(condition) {
        try {
            let result = await Bid.deleteMany(condition);

            if (result.deletedCount === 0) {
                throw new Error("No bids found to delete.");
            }

            return `${result.deletedCount} bids have been deleted.`;
        } catch (e) {
            console.log(e.message);
            throw new Error(e.message);
        }
    },




    // search retail trends by sector or month
    async searchRetailTrends(query) {
        try {
            let condition = {
                $or: [
                    { retail_sector: { $regex: query, $options: 'i' } },
                    { month: { $regex: query, $options: 'i' } }
                ]
            };

            let result = await RetailTrend.find(condition);

            if (result.length === 0) {
                throw new Error("No retail trend data found");
            }

            return result;
        } catch (e) {
            console.log(e.message);
            throw new Error(e.message);
        }
    },








    //get all retail trend

    async getAllRetailTrends() {
        try {
            let result = await RetailTrend.find();
            if (result.length === 0) {
                throw new Error("No retail trend data available.");
            }
            return result;
        } catch (e) {
            console.log(e.message);
            throw new Error(e.message);
        }
    },



//external api amazon


// Search Amazon products (external API)
async searchAmazonProducts(query) {
    try {
        let response = await axios.get("https://real-time-amazon-data.p.rapidapi.com/search", {
            params: { query: query, country: "US" },
            headers: {
                "x-rapidapi-host": "real-time-amazon-data.p.rapidapi.com",
               "x-rapidapi-key": process.env.RAPIDAPI_KEY

            }
        });

        return response.data; 
    } catch (e) {
        console.log(e.message);
        throw new Error("Error fetching data from Amazon API");
    }
},











// Get products added by a seller
async getProductsBySellerId(sellerId) {
    try {
        let result = await products.find({ seller_id: sellerId })
            .populate('winner_id', ['name']);

        if (result.length === 0) throw new Error("No products found for this seller");

        let cleanResult = [];

        for (let i = 0; i < result.length; i++) {
            let p = result[i];
            cleanResult.push({
                _id: p._id,
                name: p.name,
                category: p.category,
                image: p.image,
                endDate: p.endDate,
                endTime: p.endTime,
                startingBid: p.startingBid,
                status: p.status,
                winner: p.winner_id?.name || "No winner yet",
                winningBidAmount: p.winningBidAmount || "-"
            });
        }

        return cleanResult;
    } catch (e) {
        console.log(e.message);
        throw new Error(e.message);
    }
},













async getUser(user_id, password) {
    try {
        let result = await users.findOne({ user_id: user_id, password: password });
        return result;
    } catch (e) {
        console.log(e.message);
        throw new Error("Error retrieving login credentials");
    }
},



async updateToken(id, token) {
    try {
        await users.findByIdAndUpdate(id, { token: token });
        return;
    } catch (e) {
        console.log(e.message);
        throw new Error("Error updating token");
    }
},

async checkToken(token) {
    try {
        let result = await users.findOne({ token: token });
        return result;
    } catch (e) {
        console.log(e.message);
        throw new Error("Error checking token");
    }
},




async removeToken(id) {
    try {
        await users.findByIdAndUpdate(id, { $unset: { token: 1 } });
        return;
    } catch (e) {
        console.log(e.message);
        throw new Error("Error at the server. Please try again later.");
    }
}


};



module.exports = db;
