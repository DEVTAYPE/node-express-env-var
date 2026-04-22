import fs from "fs";
import http2 from "http2";

const server = http2.createSecureServer(
  {
    key: "",
    cert: "",
  },
  (req, res) => {
    console.log(req.url);

    if (req.url == "/") {
      res.writeHead(200, {
        "content-type": "text/html",
      });
      res.write(
        fs.readFileSync("./public/index.html", {
          encoding: "utf-8",
        }),
      );
      res.end();
      return;
    }

    res.writeHead(200, {
      "content-type": "application/json",
    });
    res.write(JSON.stringify({ hola: "juan" }));
    res.end();
  },
);

server.listen(8080, () => {
  console.log("Server running on port 8080!!");
});
