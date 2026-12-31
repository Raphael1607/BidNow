                const express = require('express');
                const router = express.Router();
                const Product = require('./models/product.js');


                const db = require("./services/dbservice.js");

                const crypto = require('crypto'); 
                const fetch = require("node-fetch");

                const upload = require("./middleware/uploadMiddleware");


                db.connect()
                    .then(function (response) {
                        console.log(response);
                    })
                    .catch(function (error) {
                        console.log(error.message);
                    });

                router.use(express.urlencoded({
                    extended: true
                }));


                function authenticationCheck(req, res, next) {
                    let token = req.query.token;

                    if (!token) {
                        res.status(401).json({ message: "No token provided." });
                    } else {
                        db.checkToken(token)
                            .then(function (response) {
                                if (response) {
                                    res.locals.userId = response._id; 
                                    next(); 
                                } else {
                                    res.status(401).json({ message: "Invalid token." });
                                }
                            })
                            .catch(function (error) {
                                res.status(500).json({ message: error.message });
                            });
                    }
                }











                router.use(express.json());

               

                // Products  
                router.post('/api/products', authenticationCheck);           // Add a new product
                router.put('/api/products/*', authenticationCheck);          // Update product by ID
                router.delete('/api/products/*', authenticationCheck);       // Delete product by ID

                // Bids  
                router.post('/api/bids', authenticationCheck);               // Place a new bid
                router.delete('/api/bids/*', authenticationCheck);           // Delete all bids for a product

                // User 
                router.put('/api/users/*', authenticationCheck);             // Update user by ID
                router.delete('/api/users/*', authenticationCheck);          // Delete user by ID

                
                router.get('/api/users/logout', authenticationCheck);   
                //get my profile     
                   router.get('/api/users/me', authenticationCheck);



                //get bid history logged in
                router.get('/api/bids/history', authenticationCheck);


                //get product added histroy logged in
                router.get('/api/products/seller', authenticationCheck);






                // Add user (register)
                router.post('/api/users', function (req, res) {
                    let data = req.body;


    if (!data.name || !data.user_id || !data.password) {
        return res.status(400).json({ message: "Name, user_id, and password are required." });
    }


                    db.adduser(data.name, data.user_id, data.password)
                    .then(function(response) {
                        res.status(200).json({ "message": response });
                    })
                    .catch(function(error) {
                        res.status(500).json({ "message": error.message });
                    });
                });






                router.post('/api/users/login', function (req, res) {
                    let data = req.body;

                    db.getUser(data.user_id, data.password)
                        .then(function (response) {
                            if (!response) {
                                res.status(401).json({ message: "Login unsuccessful. Please try again later." });
                            } else {
                                let strToHash = response.user_id + Date.now();
                                let token = crypto.createHash('md5').update(strToHash).digest('hex');

                                db.updateToken(response._id, token)
                                    .then(function () {
                                        res.status(200).json({ message: "Login successful", token: token });
                                    })
                                    .catch(function (error) {
                                        res.status(500).json({ message: error.message });
                                    });
                            }
                        })
                        .catch(function (error) {
                            res.status(500).json({ message: error.message });
                        });
                });

                router.get('/api/users/logout', authenticationCheck, function (req, res) {
                    let id = res.locals.userId;

                    db.removeToken(id)
                        .then(function () {
                            res.status(200).json({ message: 'Logout successful' });
                        })
                        .catch(function (error) {
                            res.status(500).json({ message: error.message });
                        });
                });







                //getalluser
                router.get('/api/users', function (req, res) {
                    db.getAllUsers()
                        .then(function (response) {
                            res.status(200).json(response);
                        })
                        .catch(function (error) {
                            res.status(500).json({ message: error.message });
                        });
                });



                // Get current user's profile 
                router.get('/api/users/me', function (req, res) {
                    let id = res.locals.userId;

                    db.getUserById(id)
                        .then(function (response) {
                            res.status(200).json(response);
                        })
                        .catch(function (error) {
                            res.status(500).json({ message: error.message });
                        });
                });







                router.get('/api/users/:id', function (req, res) {
                    let id = req.params.id;

                    db.getUserById(id)
                        .then(function (response) {
                            res.status(200).json(response);
                        })
                        .catch(function (error) {
                            res.status(500).json({ message: error.message });
                        });
                });







                
                router.put('/api/users/:id', function(req, res) {
                    let id = req.params.id;
                    let data = req.body; 
                    let userId = res.locals.userId; 

                    db.getUserById(id)
                    .then(function(response) {
                        if (!response) {
                            res.status(200).json({ "message": "Unable to find record to update" });
                        } else {
                            if (!response._id.equals(userId)) {
                                res.status(403).json({ "message": "You are not authorized to perform this action." });
                            } else {
                                db.updateUserById(id, {
                                    name: data.name,
                                    password: data.password
                                })
                                .then(function(response) {
                                    res.status(200).json({ "message": response });
                                })
                                .catch(function(error) {
                                    res.status(500).json({ "message": error.message });
                                });
                            }
                        }
                    })
                    .catch(function(error) {
                        res.status(500).json({ "message": error.message });
                    });
                });






                //delete user by id 
                router.delete('/api/users/:id', function(req, res) {
                    let id = req.params.id;
                    let userId = res.locals.userId;

                    db.getUserById(id)
                    .then(function(response) {
                        if (!response) {
                            res.status(200).json({ "message": "Unable to find record to delete" });
                        } else {
                        
                            if (!response._id.equals(userId)) {
                                res.status(403).json({ "message": "You are not authorized to perform this action." });
                            } else {
                                db.deleteUserById(id)
                                .then(function(response) {
                                    res.status(200).json({ "message": response });
                                })
                                .catch(function(error) {
                                    res.status(500).json({ "message": error.message });
                                });
                            }
                        }
                    })
                    .catch(function(error) {
                        res.status(500).json({ "message": error.message });
                    });
                });












           

                // Get products added by this seller 
                router.get('/api/products/seller', function (req, res) {
                    let userId = res.locals.userId;

                    db.getProductsBySellerId(userId)
                        .then(function (response) {
                            res.status(200).json(response);
                        })
                        .catch(function (error) {
                            res.status(500).json({ message: error.message });
                        });
                });

           



                // Add product


                router.post('/api/products', upload.single("image"), function (req, res) {
                    let userId = res.locals.userId;
                    let data = req.body;
                    let imageUrl = "";//  // storess the public url path of the uploaded image

                    // once the img is saved to uplaods 
                    // it will then  stores its new filename in req.file.filename.
                    if (req.file) {
                        imageUrl = "/uploads/" + req.file.filename;
                    }

                    db.addProduct(
                        data.name,
                        data.description,
                        data.category,
                        imageUrl,
                        data.endDate,
                        data.endTime,
                        userId,
                        data.startingBid,
                        "open"
                    )
                    .then(function (response) {
                        res.status(200).json({ message: response });
                    })
                    .catch(function (error) {
                        res.status(500).json({ message: error.message });
                    });
                });

















                // get all products
                router.get('/api/products', function (req, res) {
                    db.getAllProducts()
                        .then(function (response) {
                            res.status(200).json(response);
                        })
                        .catch(function (error) {
                            res.status(500).json({ message: error.message });
                        });
                });










                // get products by category
                router.get('/api/products/category/:value', function (req, res) {
                    let value = req.params.value;

                    db.getProductsByCategory(value)
                        .then(function (response) {
                            res.status(200).json(response);
                        })
                        .catch(function (error) {
                            res.status(500).json({ message: error.message });
                        });
                });






                // get product by ID
                router.get('/api/products/:id', function (req, res) {
                    let id = req.params.id;
                    db.getProductById(id)
                        .then(function (response) {
                            res.status(200).json(response);
                        })
                        .catch(function (error) {
                            res.status(500).json({ message: error.message });
                        });
                });








                // update product by ID
router.put('/api/products/:id', function (req, res) {
    let id = req.params.id;
    let data = req.body;
    let userId = res.locals.userId; 

    //  check if there are any bids for this product
    db.hasBids(id)
        .then(function (bidsExist) {
            if (bidsExist) {
                return res.status(403).json({ message: "Product cannot be edited after bids have been placed." });
            }

            Product.findById(id)
                .then(function (product) {
                    if (!product) {
                        res.status(404).json({ message: "Product not found" });
                    } else {
                        // Ensure only the seller can update their own product
                        if (!product.seller_id.equals(userId)) {
                            res.status(403).json({ message: "You are not authorized to update this product." });
                        } else {
                            db.updateProductById(id, data)
                                .then(function (response) {
                                    res.status(200).json({ message: response });
                                })
                                .catch(function (error) {
                                    res.status(500).json({ message: error.message });
                                });
                        }
                    }
                })
                .catch(function (error) {
                    res.status(500).json({ message: error.message });
                });
        })
        .catch(function (error) {
            res.status(500).json({ message: error.message });
        });
});










                // delete product by ID
            
router.delete('/api/products/:id', function (req, res) {
    let id = req.params.id;
    let userId = res.locals.userId;

    Product.findById(id)
        .then(function (product) {
            if (!product) {
                res.status(404).json({ message: "Product not found" });
            } else {
                if (!product.seller_id || !product.seller_id.equals(userId)) {
                    res.status(403).json({ message: "You are not authorized to delete this product." });
                } else {
                    db.hasBids(id)
                        .then(function (bidsExist) {
                            if (bidsExist) {
                                return res.status(403).json({ message: "Product cannot be deleted after bids have been placed." });
                            }

                            db.deleteProductById(id)
                                .then(function (response) {
                                    res.status(200).json({ message: response });
                                })
                                .catch(function (error) {
                                    res.status(500).json({ message: error.message });
                                });
                        })
                        .catch(function (error) {
                            res.status(500).json({ message: error.message });
                        });
                }
            }
        })
        .catch(function (error) {
            res.status(500).json({ message: error.message });
        });
});






                // search product
                router.post('/api/search', function (req, res) {
                    let data = req.body.query;

                    db.searchProducts(data)
                        .then(function (response) {
                            res.status(200).json(response);
                        })
                        .catch(function (error) {
                            res.status(500).json({ message: error.message });
                        });
                });















                // place bid

                router.post('/api/bids', function (req, res) {
                    let data = req.body;
                    let userId = res.locals.userId;

                    db.placeBid(data.product_id, userId, data.amount)
                        .then(function (response) {
                            // Emit Socket.IO event here
                            const io = req.app.get('socketio');   // Get io instance
                            io.emit('new-bid', {
                                productId: data.product_id,
                                bidderName: response.bidderName,
                                amount: response.amount
                            });

                            res.status(200).json({ message: response.message });
                        })
                        .catch(function (error) {
                            res.status(500).json({ message: error.message });
                        });
                });










            












                // get bid stats by product ID
                router.get('/api/products/:id/bid-stats', function (req, res) {
                    let id = req.params.id;
                    let condition = { product_id: id };
                    db.getBidStatsByProductId(id, condition)
                        .then(function (response) {
                            res.status(200).json(response);
                        })
                        .catch(function (error) {
                            res.status(500).json({ message: error.message });
                        });
                });








                // get winning bid by product ID
                router.get('/api/products/:id/winner', function (req, res) {
                    let id = req.params.id;
                    let condition = { product_id: id };

                    db.getWinningBid(condition)
                        .then(function (response) {
                            res.status(200).json(response);
                        })
                        .catch(function (error) {
                            res.status(500).json({ message: error.message });
                        });
                });








                // get bids by user ID
                router.get('/api/bids/history', function (req, res) {
                    let userId = res.locals.userId;

                    db.getBidsByUserId(userId, { bidder_id: userId })
                        .then(function (response) {
                            res.status(200).json(response);
                        })
                        .catch(function (error) {
                            res.status(500).json({ message: error.message });
                        });
                });












                // delete bids by product ID
                router.delete('/api/bids/by-product/:id', function (req, res) {
                    let id = req.params.id;

                    db.deleteBidsByProductId({ product_id: id })
                        .then(function (response) {
                            res.status(200).json({ message: response });
                        })
                        .catch(function (error) {
                            res.status(500).json({ message: error.message });
                        });
                });


//external api
// Search Amazon products
router.get('/api/amazon/search', function (req, res) {
    let query = req.query.q;

    if (!query) {
        return res.status(400).json({ message: "Query parameter 'q' is required" });
    }

    db.searchAmazonProducts(query)
        .then(function (response) {
            res.status(200).json(response);
        })
        .catch(function (error) {
            res.status(500).json({ message: error.message });
        });
});






                // search retail trends
                router.post('/api/retailtrends/search', function (req, res) {
                    let data = req.body.query;

                    db.searchRetailTrends(data)
                        .then(function (response) {
                            res.status(200).json(response);
                        })
                        .catch(function (error) {
                            res.status(500).json({ message: error.message });
                        });
                });



                //get all retail trend

                router.get('/api/retailtrends', function (req, res) {
                    db.getAllRetailTrends()
                        .then(function (response) {
                            res.status(200).json(response);
                        })
                        .catch(function (error) {
                            res.status(500).json({ message: error.message });
                        });
                });









                module.exports = router;
