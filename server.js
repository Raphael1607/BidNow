
const express = require('express');
const app = express();


// wrap  Express app inside an HTTP server
const http = require('http').createServer(app);   

// Create a Socket.IO server and attach it to the HTTP server 
const io = require('socket.io')(http);  

const port = 3000;
const routes = require('./routes.js');

app.use(express.json());
app.use('/', routes);


app.use("/uploads", express.static("public/uploads")); 



app.use(express.static('views'));

app.set('socketio', io);                            // Make io available in routes/db 

//  Handle new socket connections
io.on('connection', (socket) => {
    console.log('A user connected');

    socket.on('disconnect', () => {
        console.log('A user disconnected');
    });
});

http.listen(port, function () {
    console.log('Server (with Socket.IO) started on port ' + port);
});













