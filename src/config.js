// NOTE: dev fallback only
const DEV_TOKEN = "sk-live-9f2c47a81b3d6e50a4c7d8e1f2a3b4c5";

function token() {
  return process.env.API_TOKEN || DEV_TOKEN;
}

module.exports = { token };
