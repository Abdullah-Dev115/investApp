# InvestApp - Mobile Application

> ** Learning Project**: This is my first mobile application ever, developed as part of my internship. This project represents my journey into mobile development and serves as a valuable learning experience.

A mobile application for the InvestApp real estate investment platform, enabling users to browse investment opportunities, manage their portfolio, process payments, and track their investments on the go.

## ⚠️ Important Notice

**This project is incomplete and was discontinued 2 months ago.** It was created purely as a learning exercise during my internship and contains many unimplemented features and inconsistencies:

- **UI/Color Inconsistencies**: Some components may have inconsistent colors due to design system changes.
- **Incomplete Features**: Many features are partially implemented or missing entirely (Because time limitation on the internship)
- **Learning Purpose**: This app was built to learn mobile development concepts, not for production use
- **Backend Required**: This app requires the FirstBrick backend to be running

## Prerequisites

Before running this application, you **MUST** have the FirstBrick backend running:

1. Clone and setup the backend: [FirstBrick Backend Repository](https://github.com/Abdullah-Dev115/Firstbrick-real-estate)
2. Follow the backend setup instructions to start all required microservices
3. Ensure the following services are running:
   - **Account Service** (Port 5291)
   - **Investment Service** (Port 5069)
   - **Payment Service** (Port 5052)
   - **RabbitMQ** (With docker)
   - **PostgreSQL** (Database)

---

### ✅ Implemented Features

- **Investment Opportunities**
- Browse available real estate investment funds
- View fund details and information
- Filter and search opportunities (partially)

- **Portfolio Management**
- View investment portfolio
- Track investment performance (basic)
- Investment history

- **Wallet & Payments**
- View wallet balance
- Top-up with Apple Pay integration (Mock)
- Transaction history
- Transaction details

- **Internationalization**
- Arabic (RTL support)
- English (LTR support)

- **UI Components**
- Custom skeleton loaders
- Bottom sheets
- Animated components with Reanimated
- Charts and data visualization (basic)

### Missing/Incomplete Features

- User profile editing
- Complete investment flow
- Document management
- Notifications system
- Settings functionality
- Reports generation
- Search and filter refinements
- Many UI polish items

## 🛠️ Tech Stack

### Core Technologies

- **Framework**: React Native 0.79.5
- **Platform**: Expo ~53.0
- **Navigation**: Expo Router 5.1.4
- **State Management**: Zustand 5.0.7
- **Styling**: NativeWind 4.1.23 (TailwindCSS for React Native)

---

## Getting Started

### 1. Install Dependencies

```
npm install
```

### 2. Configure Backend URL

Add or update .env file with required credentionals.:

```.env
EXPO_PUBLIC_ACCOUNT_MICROSERVICE_URL="http://localhost:5291"
EXPO_PUBLIC_INVESTMENT_MICROSERVICE_URL="http://localhost:5069"
EXPO_PUBLIC_PAYMENT_MICROSERVICE_URL="http://localhost:5052"
```

# Start Expo development server

```
npx expo start
```

---

<div align="center">

**⚠️ This is a learning project and is not production-ready ⚠️**

</div>
