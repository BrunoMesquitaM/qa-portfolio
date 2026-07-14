// 16 - WebSocket Test
import ws from "k6/ws";
import { check } from "k6";

const BASE_URL = __ENV.WS_URL || "wss://quickpizza.grafana.com/ws/pizza";

export const options = {
  vus: 2,
  duration: "10s",
};

export default function () {
  const url = `${BASE_URL}`;

  const res = ws.connect(url, function (socket) {
    socket.on("open", function () {
      console.log("WebSocket connection established");

      socket.setInterval(function () {
        socket.send(JSON.stringify({ action: "getRecommendation" }));
      }, 2000);
    });

    socket.on("message", function (data) {
      const msg = JSON.parse(data);
      check(msg, {
        "received a message": () => msg !== undefined,
      });
    });

    socket.on("error", function (e) {
      console.error("WebSocket error:", e);
    });

    socket.on("close", function () {
      console.log("WebSocket connection closed");
    });

    socket.setTimeout(function () {
      socket.close();
    }, 8000);
  });

  check(res, {
    "WebSocket connected successfully": () => res && res.status === undefined,
  });
}
