const express = require("express");
const app = express();
const PORT = 9000;

const CLIENT_ID = "demo-client";
const REDIRECT_URI = "http://localhost:9000/callback";
const AUTH_SERVER = "http://localhost:9001/authorize";

app.get("/", (req, res) => {
  res.send(`
    <h1>Client</h1>
    <a href="/start">Login via Auth Server</a>
  `);
});

// Auth 서버로 리디렉트 요청
app.get("/start", (req, res) => {
  const url = `${AUTH_SERVER}?client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(
    REDIRECT_URI
  )}&response_type=code`;
  res.redirect(url);
});

// Auth 서버에서 리디렉트된 콜백 처리
app.get("/callback", (req, res) => {
  const { code } = req.query;
  res.send(`
    <h1>Callback</h1>
    <p>받은 code: ${code}</p>
    <a href="/">다시 시작</a>
  `);
});

app.listen(PORT, () => {
  console.log(`Client running at http://localhost:${PORT}`);
});
