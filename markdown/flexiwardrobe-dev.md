# FlexiWardrobe E-Commerce System - Development Reference

## 1. Project Overview
**FlexiWardrobe** is an e-commerce platform that allows customers to browse and purchase standard products as well as curated "Capsules" (curated collections of products). The system supports role-based access control for Customers and Admins, streamlined checkout with QR code payment integration, and optimized embedded document management for shipping addresses.

## 2. System Actors & Use Cases
Based on the system boundary of the "FlexiWardrobe E-Commerce System", there are two primary actors: Customer and Admin.

### 2.1 Customer
The Customer actor has access to the following use cases:
*   **Authentication**: Login / Register
*   **Browsing**: Browse Products & Capsules
*   **Account Management**: Manage Shipping Addresses
*   **Shopping**: Add to Cart
*   **Checkout Process**: Checkout
    *   *Includes*: Place Order
    *   *Includes*: Pay via QR Code

### 2.2 Admin
The Admin actor is responsible for backend management and logistics:
*   **Catalog Management**: Manage Products, Manage Capsules
*   **Order Fulfillment**: Verify Payments & Orders
*   **Logistics**: Update Shipping & Tracking

## 3. Logical ER Diagram (NoSQL Database Schema)
The system is structured for a NoSQL database environment (e.g., MongoDB). The extracted schema definitions are as follows:

### 3.1 `USERS` Collection
Stores both Customer and Admin account details. It utilizes embedded documents for address management to optimize data retrieval.
*   `_id`: ObjectId
*   `email`: String
*   `password`: String
*   `first_name`: String
*   `last_name`: String
*   `phone`: String
*   `role`: String (Enum: `["customer", "admin"]`)
*   `created_at`: Date
*   `updated_at`: Date
*   **`shipping_addresses`** (Embedded Array):
    *   `is_default`: Boolean
    *   `address_line`: String
    *   `province`: String
    *   `postal_code`: String

### 3.2 `CAPSULES` Collection
Capsules group multiple products together.
*   `_id`: ObjectId
*   `title`: String
*   `description`: String
*   `image_url`: String
*   `is_active`: Boolean
*   `products`: Array of ObjectIds (Reference -> `products._id`)

### 3.3 Implied Collections (Action Items for AI Opencode)
Based on the relationships and use cases, the following collections must also be scaffolded during development:
*   **`PRODUCTS`**: Referenced by `CAPSULES.products`. Requires fields such as name, price, stock, and variations.
*   **`ORDERS`**: Implied by the "Place Order", "Verify Payments", and "Update Shipping & Tracking" use cases. Needs to reference `USERS._id`, contain cart details, payment status, and tracking IDs.

## 4. Implementation Guidelines
*   **Database Strategy**: Utilize MongoDB. Note the one-to-many relationship where a single user can have multiple embedded shipping addresses. Ensure referential integrity when resolving the `products` array inside the `CAPSULES` collection.
*   **Authentication**: Establish a robust authentication mechanism differentiating between the `"customer"` and `"admin"` roles.
*   **Checkout Flow**: Build the checkout endpoint to automatically generate a QR Code payload for the customer, and prepare an admin dashboard view specifically for cross-referencing bank slips/QR receipts with placed orders.