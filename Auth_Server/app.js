const express = require("express");
const app = express();
const PORT = 9001;

app.get("/", (req, res) => {
  res.send("<h1>Auth Server</h1><p>/authorize 엔드포인트 사용 가능</p>");
});

// 클라이언트 요청을 받고 승인했다고 가정 → code와 함께 클라이언트 Callback으로 Redirect
app.get("/authorize", (req, res) => {
  const { client_id, redirect_uri } = req.query;

  // 단순히 승인 처리했다고 가정
  const code = "abc123"; // 랜덤 코드를 생성했다고 가정
  const redirectUrl = `${redirect_uri}?code=${code}`;
  res.redirect(redirectUrl);
});

app.listen(PORT, () => {
  console.log(`Auth server running at http://localhost:${PORT}`);
});
