const { chromium } = require("playwright-core"),
  fs = require("fs");
(async () => {
  let b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
  });
  await Promise.all(
    [0, 1, 2].map(async (n) => {
      let p = await b.newPage();
      await p.goto(
        require("node:url").pathToFileURL(__dirname + "/../index.html").href,
      );
      await p.evaluate(async () => {
        await document.fonts.load("54px Fun");
        window.c = document.createElement("canvas");
        c.width = 1280;
        c.height = 720;
      });
      for (let i = n; i < (process.env.SMOKE ? 3 : 42 * 24); i += 3) {
        let s = await p.evaluate((t) => {
          draw(t);
          let g = c.getContext("2d"),
            bg = g.createRadialGradient(620, 375, 0, 620, 375, 820);
          bg.addColorStop(0, "#fff6cb");
          bg.addColorStop(0.7, "#ffdb79");
          bg.addColorStop(1, "#ffc455");
          g.fillStyle = bg;
          g.fillRect(0, 0, 1280, 720);
          g.drawImage(document.querySelector("canvas"), 0, 0);
          g.font = "54px Fun";
          g.textAlign = "center";
          let str = document.querySelector("#caption").textContent,
            w = g.measureText(str).width + 62;
          g.fillStyle = "#fff9e5";
          g.beginPath();
          g.roundRect(640 - w / 2, 20, w, 78, 39);
          g.fill();
          g.fillStyle = "#17253c";
          g.fillText(str, 640, 77);
          return c.toDataURL("image/jpeg", 0.95).split(",")[1];
        }, i / 24);
        fs.writeFileSync("frames/" + i + ".jpg", Buffer.from(s, "base64"));
      }
    }),
  );
  await b.close();
})();
