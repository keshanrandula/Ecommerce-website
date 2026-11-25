# Entity-Relationship (ER) Diagram & Data Models

This document outlines the database schema design for MongoDB collections using Mongoose.

---

## 1. Entity Relationship Overview

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    USER ||--o{ REVIEW : writes
    PRODUCT ||--o{ REVIEW : receives
    CATEGORY ||--o{ PRODUCT : contains
    ORDER ||--|{ ORDER_ITEM : includes
    PRODUCT ||--o{ ORDER_ITEM : referenced_in

    USER {
        ObjectId _id PK
        string name
        string email UK
        string password
        string role "user | admin"
        object address
        date createdAt
    }

    CATEGORY {
        ObjectId _id PK
        string name
        string slug UK
        string description
        string image
    }

    PRODUCT {
        ObjectId _id PK
        string name
        string slug UK
        string description
        number price
        number countInStock
        string image
        string[] images
        ObjectId category FK
        number rating
        number numReviews
        date createdAt
    }

    ORDER {
        ObjectId _id PK
        ObjectId user FK
        array orderItems
        object shippingAddress
        string paymentMethod
        object paymentResult
        number itemsPrice
        number taxPrice
        number shippingPrice
        number totalPrice
        boolean isPaid
        date paidAt
        boolean isDelivered
        date deliveredAt
        string status "Pending | Processing | Shipped | Delivered | Cancelled"
        date createdAt
    }

    REVIEW {
        ObjectId _id PK
        ObjectId user FK
        ObjectId product FK
        string name
        number rating
        string comment
        date createdAt
    }
```

---

## 2. Collection Schemas

- **Users:** Authentication, profile info, role-based authorization (Admin / Customer).
- **Products:** Core product catalog data, pricing, inventory stock, ratings.
- **Categories:** Grouping and taxonomy for products.
- **Orders:** Transaction details, ordered items snapshot, delivery status, pricing totals.
- **Reviews:** User-submitted ratings (1-5 stars) and feedback per product.
