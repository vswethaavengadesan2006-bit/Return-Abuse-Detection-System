const jsonHeaders = {
  "Content-Type": "application/json"
};

async function request(path, options = {}) {
  const response = await fetch(path, options);
  const contentType = response.headers.get("content-type") || "";
  const body = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message = typeof body === "string" ? body : body.message;
    throw new Error(message || `Request failed: ${response.status}`);
  }

  return body;
}

export const api = {
  getUsers: () => request("/api/users"),
  createUser: (user) =>
    request("/api/users", {
      method: "POST",
      headers: jsonHeaders,
      body: JSON.stringify(user)
    }),
  getOrders: () => request("/api/orders"),
  getOrdersByUser: (userId) => request(`/api/orders/user/${userId}`),
  createOrder: (order) =>
    request("/api/orders", {
      method: "POST",
      headers: jsonHeaders,
      body: JSON.stringify(order)
    }),
  getReturns: () => request("/api/returns"),
  getReturnsByUser: (userId) => request(`/api/returns/user/${userId}`),
  createReturn: (returnRequest) =>
    request("/api/returns", {
      method: "POST",
      headers: jsonHeaders,
      body: JSON.stringify(returnRequest)
    }),
  getAnalysis: () => request("/api/analysis/all"),
  getActions: () => request("/api/action/all"),
  getAlerts: () => request("/api/alert/all")
};
