import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Lock,
  PackagePlus,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  Unlock,
  UserPlus,
  Users
} from "lucide-react";
import { api } from "./api";

const emptyUser = { name: "", email: "" };
const emptyOrder = { userId: "", productName: "", quantity: 1 };
const emptyReturn = { userId: "", orderId: "", reason: "" };

function statusFromRisk(risk = 0) {
  if (risk > 80) return "BLOCKED";
  if (risk > 50) return "WARNING";
  return "NORMAL";
}

function cleanStatus(value, risk = 0) {
  const status = String(value || "").toUpperCase();
  if (status.includes("BLOCK")) return "BLOCKED";
  if (status.includes("WARN")) return "WARNING";
  if (status.includes("NORMAL")) return "NORMAL";
  return statusFromRisk(risk);
}

async function settle(label, loader, fallback) {
  try {
    return { label, data: await loader(), error: "" };
  } catch (error) {
    return { label, data: fallback, error: error.message || "Service unavailable" };
  }
}

function Header({ activeView, onViewChange, onRefresh, loading }) {
  return (
    <header className="app-header">
      <div>
        <p className="eyebrow">Return Abuse Detection System</p>
        <h1>{activeView === "customer" ? "Customer Portal" : "Admin Dashboard"}</h1>
      </div>
      <div className="header-actions">
        <div className="view-toggle">
          <button className={activeView === "customer" ? "active" : ""} onClick={() => onViewChange("customer")}>
            Customer
          </button>
          <button className={activeView === "admin" ? "active" : ""} onClick={() => onViewChange("admin")}>
            Admin
          </button>
        </div>
        <button className="icon-button" onClick={onRefresh} disabled={loading} title="Refresh data">
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>
    </header>
  );
}

function CustomerPortal({ users, orders, actionsByUser, manualStatusByUser, onCreateUser, onCreateOrder, onCreateReturn }) {
  const [mode, setMode] = useState("login");
  const [selectedUserId, setSelectedUserId] = useState("");
  const [userForm, setUserForm] = useState(emptyUser);
  const [orderForm, setOrderForm] = useState(emptyOrder);
  const [returnForm, setReturnForm] = useState(emptyReturn);

  const currentUserId = Number(selectedUserId);
  const currentUser = users.find((user) => user.id === currentUserId);
  const currentAction = actionsByUser[currentUserId];
  const currentStatus = manualStatusByUser[currentUserId] || cleanStatus(currentAction?.action, currentAction?.returnScore);
  const risk = currentAction?.returnScore || 0;
  const userOrders = orders.filter((order) => order.userId === currentUserId);
  const isBlocked = currentStatus === "BLOCKED";
  const isWarning = currentStatus === "WARNING";

  async function submitUser(event) {
    event.preventDefault();
    const created = await onCreateUser(userForm);
    if (!created) return;
    setUserForm(emptyUser);
    setSelectedUserId(String(created.id));
    setMode("dashboard");
  }

  async function submitOrder(event) {
    event.preventDefault();
    await onCreateOrder({
      ...orderForm,
      userId: currentUserId,
      quantity: Number(orderForm.quantity)
    });
    setOrderForm(emptyOrder);
  }

  async function submitReturn(event) {
    event.preventDefault();
    await onCreateReturn({
      ...returnForm,
      userId: currentUserId,
      orderId: Number(returnForm.orderId)
    });
    setReturnForm(emptyReturn);
  }

  if (mode !== "dashboard" || !currentUser) {
    return (
      <section className="portal-grid">
        <form className="panel auth-panel" onSubmit={submitUser}>
          <div className="panel-title">
            <UserPlus size={20} />
            <h2>Register Customer</h2>
          </div>
          <label>
            Name
            <input value={userForm.name} onChange={(event) => setUserForm({ ...userForm, name: event.target.value })} required />
          </label>
          <label>
            Email
            <input
              type="email"
              value={userForm.email}
              onChange={(event) => setUserForm({ ...userForm, email: event.target.value })}
              required
            />
          </label>
          <button type="submit">Register and Open Dashboard</button>
        </form>

        <div className="panel auth-panel">
          <div className="panel-title">
            <Users size={20} />
            <h2>Customer Login</h2>
          </div>
          <UserSelect users={users} value={selectedUserId} onChange={setSelectedUserId} />
          <button disabled={!selectedUserId} onClick={() => setMode("dashboard")}>
            Open Customer Dashboard
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="customer-dashboard">
      <div className="status-band">
        <div>
          <p className="eyebrow">Logged In Customer</p>
          <h2>{currentUser.name}</h2>
          <span>{currentUser.email}</span>
        </div>
        <div className="status-summary">
          <StatusBadge status={currentStatus} />
          <strong>{Number(risk).toFixed(1)}% risk</strong>
        </div>
      </div>

      {isWarning && <div className="notice warning">Warning: your return rate is high. Orders and returns are still allowed.</div>}
      {isBlocked && <div className="notice blocked">Account Restricted</div>}

      <div className="workspace-grid two">
        <form className="panel" onSubmit={submitOrder}>
          <div className="panel-title">
            <PackagePlus size={20} />
            <h2>Place Order</h2>
          </div>
          <label>
            Product Name
            <input
              value={orderForm.productName}
              onChange={(event) => setOrderForm({ ...orderForm, productName: event.target.value })}
              disabled={isBlocked}
              required
            />
          </label>
          <label>
            Quantity
            <input
              type="number"
              min="1"
              value={orderForm.quantity}
              onChange={(event) => setOrderForm({ ...orderForm, quantity: event.target.value })}
              disabled={isBlocked}
              required
            />
          </label>
          <button type="submit" disabled={isBlocked}>
            Place Order
          </button>
        </form>

        <form className="panel" onSubmit={submitReturn}>
          <div className="panel-title">
            <RotateCcw size={20} />
            <h2>Request Return</h2>
          </div>
          <label>
            Order
            <select
              value={returnForm.orderId}
              onChange={(event) => setReturnForm({ ...returnForm, orderId: event.target.value })}
              disabled={isBlocked}
              required
            >
              <option value="">Select order</option>
              {userOrders.map((order) => (
                <option key={order.id} value={order.id}>
                  #{order.id} {order.productName}
                </option>
              ))}
            </select>
          </label>
          <label>
            Reason
            <textarea
              value={returnForm.reason}
              onChange={(event) => setReturnForm({ ...returnForm, reason: event.target.value })}
              disabled={isBlocked}
              required
            />
          </label>
          <button type="submit" disabled={isBlocked || !returnForm.orderId}>
            Return Order
          </button>
        </form>
      </div>
    </section>
  );
}

function AdminDashboard({
  users,
  orders,
  returnsList,
  actions,
  alerts,
  selectedUserId,
  onSelectUser,
  manualStatusByUser,
  onManualStatus
}) {
  const highRiskUsers = actions.filter((item) => cleanStatus(item.action, item.returnScore) !== "NORMAL");
  const selectedUser = users.find((user) => user.id === selectedUserId);
  const selectedOrders = orders.filter((order) => order.userId === selectedUserId);
  const selectedReturns = returnsList.filter((returnItem) => returnItem.userId === selectedUserId);
  const selectedAction = actions.find((item) => item.userId === selectedUserId);

  return (
    <section className="admin-section">
      <div className="stats-grid">
        <StatCard icon={Users} label="Total Users" value={users.length} tone="blue" />
        <StatCard icon={BarChart3} label="Total Orders" value={orders.length} tone="green" />
        <StatCard icon={RotateCcw} label="Total Returns" value={returnsList.length} tone="amber" />
        <StatCard icon={ShieldAlert} label="High Risk Users" value={highRiskUsers.length} tone="red" />
      </div>

      <div className="admin-grid">
        <div className="panel table-panel">
          <div className="panel-title">
            <BarChart3 size={20} />
            <h2>User Risk Monitoring</h2>
          </div>
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Orders</th>
                <th>Returns</th>
                <th>Risk</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {actions.map((item) => {
                const status = manualStatusByUser[item.userId] || cleanStatus(item.action, item.returnScore);
                return (
                  <tr key={item.userId} onClick={() => onSelectUser(item.userId)}>
                    <td>#{item.userId}</td>
                    <td>{item.totalOrders}</td>
                    <td>{item.totalReturns}</td>
                    <td>{Number(item.returnScore).toFixed(1)}%</td>
                    <td>
                      <StatusBadge status={status} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="panel alert-panel">
          <div className="panel-title">
            <AlertTriangle size={20} />
            <h2>Alerts</h2>
          </div>
          {alerts.length === 0 ? (
            <p className="empty-state">No blocked users reported by Alert Service.</p>
          ) : (
            <ul className="alert-list">
              {alerts.map((alert, index) => (
                <li key={`${alert}-${index}`}>{alert}</li>
              ))}
            </ul>
          )}
        </div>

        <UserDetails
          user={selectedUser}
          orders={selectedOrders}
          returnsList={selectedReturns}
          action={selectedAction}
          manualStatus={manualStatusByUser[selectedUserId]}
          onManualStatus={onManualStatus}
        />
      </div>
    </section>
  );
}

function UserDetails({ user, orders, returnsList, action, manualStatus, onManualStatus }) {
  if (!user) {
    return (
      <div className="panel details-panel">
        <div className="panel-title">
          <CheckCircle2 size={20} />
          <h2>User Detail Page</h2>
        </div>
        <p className="empty-state">Click a user in the risk table to view history and status.</p>
      </div>
    );
  }

  const risk = action?.returnScore || 0;
  const status = manualStatus || cleanStatus(action?.action, risk);

  return (
    <div className="panel details-panel">
      <div className="detail-heading">
        <div>
          <p className="eyebrow">User Detail Page</p>
          <h2>{user.name}</h2>
          <span>{user.email}</span>
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="manual-actions">
        <button onClick={() => onManualStatus(user.id, "BLOCKED")}>
          <Lock size={17} />
          Block
        </button>
        <button onClick={() => onManualStatus(user.id, "NORMAL")} className="secondary-button">
          <Unlock size={17} />
          Unblock
        </button>
      </div>

      <div className="detail-metrics">
        <span>Orders: {orders.length}</span>
        <span>Returns: {returnsList.length}</span>
        <span>Risk: {Number(risk).toFixed(1)}%</span>
      </div>
      <div className="history-grid">
        <HistoryList title="Orders History" items={orders} emptyText="No orders yet." renderItem={(item) => `#${item.id} ${item.productName} x${item.quantity}`} />
        <HistoryList title="Returns History" items={returnsList} emptyText="No returns yet." renderItem={(item) => `Order #${item.orderId}: ${item.reason}`} />
      </div>
    </div>
  );
}

function UserSelect({ users, value, onChange }) {
  return (
    <label>
      Customer
      <select value={value} onChange={(event) => onChange(event.target.value)} required>
        <option value="">Select customer</option>
        {users.map((user) => (
          <option key={user.id} value={user.id}>
            #{user.id} {user.name}
          </option>
        ))}
      </select>
    </label>
  );
}

function StatCard({ icon: Icon, label, value, tone }) {
  return (
    <article className={`stat-card ${tone}`}>
      <Icon size={22} />
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </article>
  );
}

function StatusBadge({ status }) {
  return <span className={`status ${status.toLowerCase()}`}>{status}</span>;
}

function HistoryList({ title, items, emptyText, renderItem }) {
  return (
    <div className="history-list">
      <h3>{title}</h3>
      {items.length === 0 ? (
        <p className="empty-state">{emptyText}</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id}>{renderItem(item)}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Footer() {
  return <footer>OrderFlow © 2026  
Smart Orders | Easy Returns | Fraud-Aware System  
Detecting misuse. Protecting businesses. Enhancing trust.</footer>;
}

export default function App() {
  const [activeView, setActiveView] = useState("customer");
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [returnsList, setReturnsList] = useState([]);
  const [analysis, setAnalysis] = useState([]);
  const [actions, setActions] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [manualStatusByUser, setManualStatusByUser] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [serviceErrors, setServiceErrors] = useState([]);

  const actionsByUser = useMemo(
    () => Object.fromEntries(actions.map((action) => [action.userId, action])),
    [actions]
  );

  async function loadDashboard() {
    setLoading(true);
    setMessage("");

    const results = await Promise.all([
      settle("User Service", api.getUsers, []),
      settle("Order Service", api.getOrders, []),
      settle("Return Service", api.getReturns, []),
      settle("Analysis Service", api.getAnalysis, []),
      settle("Action Service", api.getActions, []),
      settle("Alert Service", api.getAlerts, [])
    ]);

    const [usersResult, ordersResult, returnsResult, analysisResult, actionsResult, alertsResult] = results;
    const fallbackActions = usersResult.data.map((user) => {
      const totalOrders = ordersResult.data.filter((order) => order.userId === user.id).length;
      const totalReturns = returnsResult.data.filter((returnItem) => returnItem.userId === user.id).length;
      const returnScore = totalOrders === 0 ? 0 : (totalReturns / totalOrders) * 100;
      return {
        userId: user.id,
        totalOrders,
        totalReturns,
        returnScore,
        action: statusFromRisk(returnScore)
      };
    });
    const normalizedAnalysis = analysisResult.data.length > 0 ? analysisResult.data : fallbackActions;
    const normalizedActions = actionsResult.data.length > 0 ? actionsResult.data : normalizedAnalysis.map((item) => ({
      ...item,
      action: statusFromRisk(item.returnScore)
    }));
    const serviceAlerts = Array.isArray(alertsResult.data)
      ? alertsResult.data.filter((alert) => !String(alert).toUpperCase().includes("NORMAL"))
      : [];
    const fallbackAlerts = normalizedActions
      .filter((item) => cleanStatus(item.action, item.returnScore) === "BLOCKED")
      .map((item) => `CRITICAL: User ${item.userId} is BLOCKED with ${Number(item.returnScore).toFixed(1)}% return risk`);

    setUsers(usersResult.data);
    setOrders(ordersResult.data);
    setReturnsList(returnsResult.data);
    setAnalysis(normalizedAnalysis);
    setActions(normalizedActions);
    setAlerts(serviceAlerts.length > 0 ? serviceAlerts : fallbackAlerts);
    setServiceErrors(results.filter((result) => result.error));
    setLoading(false);
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  async function handleCreateUser(user) {
    try {
      const created = await api.createUser(user);
      setMessage("User Service stored the customer.");
      await loadDashboard();
      return created;
    } catch (error) {
      setMessage(error.message);
      return null;
    }
  }

  async function handleCreateOrder(order) {
    try {
      await api.createOrder(order);
      setMessage("Order Service stored the order.");
      await loadDashboard();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function handleCreateReturn(returnRequest) {
    try {
      await api.createReturn(returnRequest);
      setMessage("Return Service recorded the return.");
      await loadDashboard();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function handleManualStatus(userId, status) {
    setManualStatusByUser((current) => ({ ...current, [userId]: status }));
    setMessage(`Admin override applied: user #${userId} is ${status}.`);
  }

  return (
    <div className="app-shell">
      <Header activeView={activeView} onViewChange={setActiveView} onRefresh={loadDashboard} loading={loading} />
      <main>
        {message && <div className="toast">{message}</div>}
        {serviceErrors.length > 0 && (
          <div className="service-errors">
            {serviceErrors.map((item) => (
              <span key={item.label}>{item.label}: {item.error}</span>
            ))}
          </div>
        )}

        {activeView === "customer" ? (
          <CustomerPortal
            users={users}
            orders={orders}
            actionsByUser={actionsByUser}
            manualStatusByUser={manualStatusByUser}
            onCreateUser={handleCreateUser}
            onCreateOrder={handleCreateOrder}
            onCreateReturn={handleCreateReturn}
          />
        ) : (
          <AdminDashboard
            users={users}
            orders={orders}
            returnsList={returnsList}
            actions={actions}
            alerts={alerts}
            selectedUserId={selectedUserId}
            onSelectUser={setSelectedUserId}
            manualStatusByUser={manualStatusByUser}
            onManualStatus={handleManualStatus}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}
