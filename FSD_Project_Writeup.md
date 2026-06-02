# Return Abuse Detection System - FSD Project Write-Up

## 1. Objective

The objective of the Return Abuse Detection System is to identify customers who misuse the return facility in an e-commerce platform. In online shopping, genuine returns are important for customer satisfaction, but repeated or excessive returns can cause financial loss, stock handling issues, and operational burden for the business.

This project provides a full stack solution where customers can register, place orders, and request returns, while the admin can monitor user return behavior. The system calculates a return risk score for each user based on their total orders and total returns. According to the score, the user is classified as Normal, Warning, or Blocked.

The main goals of the system are:

- To maintain customer, order, and return details.
- To calculate the return percentage of each user.
- To detect users with high return activity.
- To show alerts for risky users.
- To allow the admin to block or unblock users.
- To provide a simple React-based user interface for customer and admin operations.

## 2. Use Case Diagram

```mermaid
flowchart LR
    Customer([Customer])
    Admin([Admin])

    Register((Register / Login))
    PlaceOrder((Place Order))
    RequestReturn((Request Return))
    ViewStatus((View Risk Status))

    ViewDashboard((View Admin Dashboard))
    MonitorRisk((Monitor User Risk))
    ViewAlerts((View Alerts))
    ViewHistory((View User Order and Return History))
    BlockUser((Block User))
    UnblockUser((Unblock User))

    Customer --> Register
    Customer --> PlaceOrder
    Customer --> RequestReturn
    Customer --> ViewStatus

    Admin --> ViewDashboard
    Admin --> MonitorRisk
    Admin --> ViewAlerts
    Admin --> ViewHistory
    Admin --> BlockUser
    Admin --> UnblockUser
```

### Use Case Description

The customer first registers or logs in to the system. After logging in, the customer can place orders and request returns for existing orders. The system continuously evaluates the customer's return behavior and displays the current status.

The admin can open the admin dashboard to view total users, total orders, total returns, and high-risk users. The admin can also select a user to view detailed order and return history. If the user's return score is high, the admin can block the user. If required, the admin can unblock the user manually.

## 3. Work Architecture Diagram

```mermaid
flowchart TB
    UI[React Frontend - Customer Portal and Admin Dashboard]

    UI --> UserAPI[User Service]
    UI --> OrderAPI[Order Service]
    UI --> ReturnAPI[Return Service]
    UI --> AnalyzerAPI[Analyzer Service]
    UI --> ActionAPI[Action Service]
    UI --> AlertAPI[Alert Service]

    UserAPI --> UserDB[(user_db)]
    OrderAPI --> OrderDB[(order_db)]
    ReturnAPI --> ReturnDB[(return_db)]

    AnalyzerAPI --> UserDB
    AnalyzerAPI --> OrderDB
    AnalyzerAPI --> ReturnDB

    ActionAPI --> UserDB
    ActionAPI --> OrderDB
    ActionAPI --> ReturnDB

    AlertAPI --> UserDB
    AlertAPI --> OrderDB
    AlertAPI --> ReturnDB

    K8S[Kubernetes Deployment Files] -. deploy .-> UserAPI
    K8S -. deploy .-> OrderAPI
    K8S -. deploy .-> ReturnAPI
    K8S -. deploy .-> AnalyzerAPI
    K8S -. deploy .-> ActionAPI
    K8S -. deploy .-> AlertAPI
```

### Architecture Explanation

The project follows a microservice-based full stack architecture. The frontend is built using React and Vite. It communicates with backend services through API calls. Each backend service is developed using Spring Boot and has a separate responsibility.

The User Service manages customer registration and customer data. The Order Service stores order details such as user ID, product name, and quantity. The Return Service stores return requests with order ID, user ID, and reason. The Analyzer Service reads data from user, order, and return databases to calculate the return score.

The Action Service decides the user status based on the calculated return score:

- `NORMAL`: return score is 50% or below.
- `WARNING`: return score is above 50%.
- `BLOCKED`: return score is above 80%.

The Alert Service generates critical alerts for users whose return score crosses the blocked threshold. Kubernetes deployment files are included to deploy each microservice separately.

## 4. Output Screenshots

### Screenshot 1: Customer Registration / Login Page

Insert screenshot here.

This screen allows a new customer to register using name and email. Existing customers can also select their profile and open the customer dashboard.

### Screenshot 2: Customer Dashboard

Insert screenshot here.

This screen displays the logged-in customer details, risk status, and return risk percentage. The customer can place a new order or request a return for an existing order.

### Screenshot 3: Warning or Blocked Customer Status

Insert screenshot here.

When the return score increases, the customer status changes to Warning or Blocked. In blocked status, the customer account is restricted from placing new orders or requesting returns.

### Screenshot 4: Admin Dashboard

Insert screenshot here.

The admin dashboard shows total users, total orders, total returns, and high-risk users. It also displays the user risk monitoring table with orders, returns, risk percentage, and status.

### Screenshot 5: User Detail Page and Alerts

Insert screenshot here.

The admin can select a user to view order history, return history, and calculated risk. The admin can block or unblock a user manually. Critical alerts are shown for users with very high return risk.

## 5. Conclusion

The Return Abuse Detection System successfully demonstrates a full stack application for detecting return misuse in an e-commerce environment. The project combines a React frontend, Spring Boot microservices, MySQL databases, and Kubernetes deployment files.

The system helps businesses monitor return behavior, calculate risk scores, generate alerts, and take action against abusive return patterns. It also preserves the customer workflow by allowing normal users to place orders and request genuine returns. Overall, the project shows how full stack development and microservice architecture can be used to solve a real-world business problem.
