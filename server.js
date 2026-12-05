const { telegram_rss } = require('telegram-rss')

var express = require('express');

let app = express();

let port = 3042

app.get("/", function (req, res) {
  res.send("你是誰阿？")
})


// 獸無限
app.get("/infurnity.xml", async (req, res) => {
  try {
    const rawXml = await telegram_rss("infurnity");

    // 1. 先將 <title> 與 <description> 的內容包進 CDATA，避免內部特殊字元干擾
    let safeXml = rawXml.replace(
      /<(title|description)>([\s\S]*?)<\/\1>/g,
      (_, tag, content) => {
        // 若原本已經包過 CDATA 則不重複處理
        if (content.trim().startsWith("<![CDATA[")) {
          return `<${tag}>${content}</${tag}>`;
        }
        const cdataContent = content.replace(/\]\]>/g, "]]]]><![CDATA[>");
        return `<${tag}><![CDATA[${cdataContent}]]></${tag}>`;
      }
    );

    // 2. 防呆：若其他標籤（例如 <link> 網址參數 ?a=1&b=2）還有未跳脫的孤立 &，統一轉為 &amp;
    // （排除 CDATA 區塊與合法的 XML 實體如 &amp; &lt; &gt; &quot; &apos; &#123;）
    safeXml = safeXml.replace(
      /<!\[CDATA\[[\s\S]*?\]\]>|&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g,
      (match) => (match === "&" ? "&amp;" : match)
    );

    res.statusCode = 200;
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.end(safeXml);
  } catch (err) {
    console.error("Failed to generate /utfg.xml:", err);
    res.statusCode = 500;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.end("Internal Server Error");
  }
});

// 以茶會毛
app.get("/furryteaparty.xml", async (req, res) => {
  try {
    const rawXml = await telegram_rss("furryteaparty_tw");

    // 1. 先將 <title> 與 <description> 的內容包進 CDATA，避免內部特殊字元干擾
    let safeXml = rawXml.replace(
      /<(title|description)>([\s\S]*?)<\/\1>/g,
      (_, tag, content) => {
        // 若原本已經包過 CDATA 則不重複處理
        if (content.trim().startsWith("<![CDATA[")) {
          return `<${tag}>${content}</${tag}>`;
        }
        const cdataContent = content.replace(/\]\]>/g, "]]]]><![CDATA[>");
        return `<${tag}><![CDATA[${cdataContent}]]></${tag}>`;
      }
    );

    // 2. 防呆：若其他標籤（例如 <link> 網址參數 ?a=1&b=2）還有未跳脫的孤立 &，統一轉為 &amp;
    // （排除 CDATA 區塊與合法的 XML 實體如 &amp; &lt; &gt; &quot; &apos; &#123;）
    safeXml = safeXml.replace(
      /<!\[CDATA\[[\s\S]*?\]\]>|&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g,
      (match) => (match === "&" ? "&amp;" : match)
    );

    res.statusCode = 200;
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.end(safeXml);
  } catch (err) {
    console.error("Failed to generate /utfg.xml:", err);
    res.statusCode = 500;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.end("Internal Server Error");
  }
});

// UTFG
app.get("/utfg.xml", async (req, res) => {
  try {
    const rawXml = await telegram_rss("utfgtw");

    // 1. 先將 <title> 與 <description> 的內容包進 CDATA，避免內部特殊字元干擾
    let safeXml = rawXml.replace(
      /<(title|description)>([\s\S]*?)<\/\1>/g,
      (_, tag, content) => {
        // 若原本已經包過 CDATA 則不重複處理
        if (content.trim().startsWith("<![CDATA[")) {
          return `<${tag}>${content}</${tag}>`;
        }
        const cdataContent = content.replace(/\]\]>/g, "]]]]><![CDATA[>");
        return `<${tag}><![CDATA[${cdataContent}]]></${tag}>`;
      }
    );

    // 2. 防呆：若其他標籤（例如 <link> 網址參數 ?a=1&b=2）還有未跳脫的孤立 &，統一轉為 &amp;
    // （排除 CDATA 區塊與合法的 XML 實體如 &amp; &lt; &gt; &quot; &apos; &#123;）
    safeXml = safeXml.replace(
      /<!\[CDATA\[[\s\S]*?\]\]>|&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g,
      (match) => (match === "&" ? "&amp;" : match)
    );

    res.statusCode = 200;
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.end(safeXml);
  } catch (err) {
    console.error("Failed to generate /utfg.xml:", err);
    res.statusCode = 500;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.end("Internal Server Error");
  }
});


// 獸曜日
app.get("/jyuuyoubi.xml", async (req, res) => {
  try {
    const rawXml = await telegram_rss("jyuuyoubi");

    // 1. 先將 <title> 與 <description> 的內容包進 CDATA，避免內部特殊字元干擾
    let safeXml = rawXml.replace(
      /<(title|description)>([\s\S]*?)<\/\1>/g,
      (_, tag, content) => {
        // 若原本已經包過 CDATA 則不重複處理
        if (content.trim().startsWith("<![CDATA[")) {
          return `<${tag}>${content}</${tag}>`;
        }
        const cdataContent = content.replace(/\]\]>/g, "]]]]><![CDATA[>");
        return `<${tag}><![CDATA[${cdataContent}]]></${tag}>`;
      }
    );

    // 2. 防呆：若其他標籤（例如 <link> 網址參數 ?a=1&b=2）還有未跳脫的孤立 &，統一轉為 &amp;
    // （排除 CDATA 區塊與合法的 XML 實體如 &amp; &lt; &gt; &quot; &apos; &#123;）
    safeXml = safeXml.replace(
      /<!\[CDATA\[[\s\S]*?\]\]>|&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g,
      (match) => (match === "&" ? "&amp;" : match)
    );

    res.statusCode = 200;
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.end(safeXml);
  } catch (err) {
    console.error("Failed to generate /utfg.xml:", err);
    res.statusCode = 500;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.end("Internal Server Error");
  }
});

// BeastAges
app.get("/BeastAges.xml", async (req, res) => {
  try {
    const rawXml = await telegram_rss("BeastAges");

    // 1. 先將 <title> 與 <description> 的內容包進 CDATA，避免內部特殊字元干擾
    let safeXml = rawXml.replace(
      /<(title|description)>([\s\S]*?)<\/\1>/g,
      (_, tag, content) => {
        // 若原本已經包過 CDATA 則不重複處理
        if (content.trim().startsWith("<![CDATA[")) {
          return `<${tag}>${content}</${tag}>`;
        }
        const cdataContent = content.replace(/\]\]>/g, "]]]]><![CDATA[>");
        return `<${tag}><![CDATA[${cdataContent}]]></${tag}>`;
      }
    );

    // 2. 防呆：若其他標籤（例如 <link> 網址參數 ?a=1&b=2）還有未跳脫的孤立 &，統一轉為 &amp;
    // （排除 CDATA 區塊與合法的 XML 實體如 &amp; &lt; &gt; &quot; &apos; &#123;）
    safeXml = safeXml.replace(
      /<!\[CDATA\[[\s\S]*?\]\]>|&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g,
      (match) => (match === "&" ? "&amp;" : match)
    );

    res.statusCode = 200;
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.end(safeXml);
  } catch (err) {
    console.error("Failed to generate /utfg.xml:", err);
    res.statusCode = 500;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.end("Internal Server Error");
  }
});



app.listen(port, () => {
  console.log(`Server is now available on port ${port}`);
});
