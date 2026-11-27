const PI_API_KEY = process.env.PI_API_KEY;
const PI_API_URL = "https://api.minepi.com/v2";
exports.handler = async (event) => {
  const headers = { "Access-Control-Allow-Origin": "*", "Content-Type": "application/json" };
  if (event.httpMethod === "OPTIONS") return { statusCode: 200, headers, body: "" };
  try {
    const body = JSON.parse(event.body || "{}");
    const { action, paymentId } = body;
    if (action === "approve") {
      await fetch(`${PI_API_URL}/payments/${paymentId}/approve`, { method: "POST", headers: { "Authorization": `Key ${PI_API_KEY}` } });
      return { statusCode: 200, headers, body: JSON.stringify({ success: true }) };
    }
    if (action === "complete") {
      await fetch(`${PI_API_URL}/payments/${paymentId}/complete`, { method: "POST", headers: { "Authorization": `Key ${PI_API_KEY}`, "Content-Type": "application/json" }, body: JSON.stringify({ txid: body.txid }) });
      return { statusCode: 200, headers, body: JSON.stringify({ success: true }) };
    }
    return { statusCode: 400, headers, body: JSON.stringify({ error: "unknown action" }) };
  } catch (e) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: e.message }) };
  }
};
