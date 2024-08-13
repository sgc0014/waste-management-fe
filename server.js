const path = require('path');
const express = require('express');
const compression = require('compression');

const DIST_DIR = path.join(__dirname, "dist");
const PUBLIC_DIR = path.join(__dirname, "public");
const PORT = 3000;

const app = express();

// Enable gzip compression
app.use(compression());

// Serve static files from the 'dist' directory
app.use(express.static(DIST_DIR));

// Serve static files from the 'public' directory
app.use(express.static(PUBLIC_DIR)); 

//Send index.html when the user access the web
app.get("*", function (req, res) {
    res.sendFile(path.join(DIST_DIR, "index.html"));
});

app.get("*.js", function (req, res, next) {
    req.url = req.url + ".gz";
    res.set("Content-Encoding", "gzip");
    next();
  }); 

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
