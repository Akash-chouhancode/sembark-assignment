#  Sembark E-Commerce Assignment

##  Overview

This project is a basic e-commerce web application built using React and TypeScript. It allows users to browse products, filter by categories, view detailed product information, and manage a shopping cart.

The application demonstrates core frontend concepts such as state management, API integration, routing, and responsive UI design.

---

##  Features

* Product listing with API integration
* Category-based filtering (API-driven)
* Product detail page with dynamic routing
* Add to cart / Remove from cart functionality
* Cart state management using MobX + Context API
* Real-time cart updates using observer
* Search and sorting functionality
* Skeleton loading for better UX
* Responsive design using inline styling
* Persistent cart using localStorage
* Cypress end-to-end testing

---

##  Tech Stack

* React (Create React App)
* TypeScript
* React Router
* MobX + Context API
* Axios
* Cypress (E2E Testing)

---

##  Project Structure

```
src/
 ├── components
 ├── pages
 ├── store
 ├── context
 ├── services
 ├── types
 ├── App.tsx
 └── index.tsx
```

---

##  Installation & Setup

1. Clone the repository

```
git clone https://github.com/Akash-chouhancode/sembark-assignment.git
```

2. Navigate to the project

```
cd sembark-assignment
```

3. Install dependencies

```
npm install
```

4. Run the project

```
npm start
```

App will run on:

```
http://localhost:3000
```

---

##  Running Tests

```
npx cypress open
```

---

##  Assumptions

* Product data is fetched from FakeStore API
* Category filtering is handled via API calls instead of local filtering
* Cart does not handle product quantity (basic implementation)
* Search and sorting are handled on the frontend

---

##  Limitations

* No authentication or user login
* No backend integration (mock API used)
* No pagination implemented
* Limited UI customization (inline styling used)

---

##  Additional Features Implemented

* Search functionality
* Sorting (price low → high / high → low)
* Skeleton loading for better UX
* Sticky navbar with cart indicator
* LocalStorage persistence for cart

---

##  AI Usage Disclosure

AI tools were used for:

* Syntax assistance
* Debugging minor issues
* Code structure suggestions

However, the application logic, architecture decisions, and implementation were developed independently.

---

##  Future Improvements

* Add pagination
* Implement product quantity in cart
* Add authentication system
* Improve UI using a design system (Tailwind / Material UI)
* Add animations and transitions

---

##  Author

Akash Lakshkar
