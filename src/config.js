function token() {
  const apiToken = process.env.API_TOKEN;
  if (!apiToken) {
    throw new Error("API_TOKEN must be set");
  }
  return apiToken;
}

module.exports = { token };
