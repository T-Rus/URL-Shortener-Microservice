require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

//start developping on 2025-09-03
const dns = require('dns');
const bodyParser = require('body-parser');
//limit of code developped on 2025-09-03

// Basic Configuration
const port = process.env.PORT || 3000;

app.use(cors());

app.use('/public', express.static(`${process.cwd()}/public`));

app.get('/', function(req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

// Your first API endpoint
app.get('/api/hello', function(req, res) {
  res.json({ greeting: 'hello API' });
});

app.listen(port, function() {
  console.log(`Listening on port ${port}`);
});

//start developping on 2025-09-03
app.use(bodyParser.urlencoded({extended: false}));

const db = [];

app.post('/api/shorturl', function(req, res){
  
  const hostname_url = new URL(req.body.url).hostname;

  dns.lookup(hostname_url, function(err, address, family) {
    if (err) {
      res.json({
        "error": "invalid url"
      });
    } else {
      let short_url = 0;
      if (db.length === 0) {
        short_url = 1;
      } else {
        short_url = db.length + 1;
      };

      const url_parse = {
        original_url: req.body.url,
        short_url: short_url
      };

      db.push(url_parse);

      res.json(url_parse);
    };
  }); 
  
});

app.get('/api/shorturl/:short', function(req, res) {
    const rd_url = db.find(i => i.short_url === parseInt(req.params.short));
    if (rd_url) {
      res.redirect(rd_url.original_url);
    } else {
      res.json({
        "error": "No short URL found for the given input"
      })
    };
});
