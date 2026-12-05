const { telegram_rss } = require('telegram-rss')

var express = require('express');

let app = express();

let port = 3042

app.get("/", function (req, res) {
  res.send("你是誰阿？")
})

app.get("/infurnity.xml", async (req, res) => {

  let result = await telegram_rss("infurnity")

  res.statusCode = 200

  res.setHeader('Content-Type', 'application/xml')

  res.setHeader('Access-Control-Allow-Origin', '*')

  res.end(result)

})

app.get("/furryteaparty.xml", async (req, res) => {

  let result = await telegram_rss("furryteaparty_tw")

  res.statusCode = 200

  res.setHeader('Content-Type', 'application/xml')

  res.setHeader('Access-Control-Allow-Origin', '*')

  res.end(result)

})

app.get("/utfg.xml", async (req, res) => {

  let result = await telegram_rss("utfgtw")

  res.statusCode = 200

  res.setHeader('Content-Type', 'application/xml')

  res.setHeader('Access-Control-Allow-Origin', '*')

  res.end(result)

})


app.listen(port, () => {
  console.log(`Server is now available on port ${port}`);
});
