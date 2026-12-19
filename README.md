# ServeEase – Local Service Booking Platform

> **Project status:** Planning and documentation phase  
> **Repository:** Initial project setup. Application source code will be added during development.

## Table of Contents

- [1. Project Overview](#1-project-overview)
- [2. Problem Statement](#2-problem-statement)
- [3. Objectives](#3-objectives)
- [4. Proposed Solution](#4-proposed-solution)
- [5. User Roles and Features](#5-user-roles-and-features)
- [6. Technology Stack](#6-technology-stack)
- [7. System Architecture](#7-system-architecture)
- [8. Database Design](#8-database-design)
- [9. Booking Workflow](#9-booking-workflow)
- [10. Functional Requirements](#10-functional-requirements)
- [11. Key Business Rules](#11-key-business-rules)
- [12. API Planning](#12-api-planning)
- [13. Development Plan](#13-development-plan)
- [14. Testing Strategy](#14-testing-strategy)
- [15. Future Enhancements](#15-future-enhancements)
- [16. Current Repository Structure](#16-current-repository-structure)

---

## 1. Project Overview

ServeEase is a proposed local service booking platform that connects customers with nearby service providers. Customers can discover services, review provider information, and request appointments through one platform. Service providers can manage their services and booking requests, while administrators oversee platform activity.

Examples of services may include plumbing, electrical work, cleaning, appliance repair, and other local services.

## 2. Problem Statement

Finding a suitable local service provider can involve searching across multiple sources, contacting providers individually, and coordinating appointment times manually. Customers may find it difficult to compare service information and track booking progress.

Service providers also need a convenient way to present their services, manage availability, and respond to customer requests.

ServeEase aims to organise these activities in one platform.

## 3. Objectives

- Provide a central platform for discovering local services.
- Allow customers to request and track service bookings.
- Help providers manage service details, availability, and requests.
- Give administrators tools to manage users, providers, categories, and complaints.
- Maintain clear booking statuses and records.
- Provide a structured foundation that can be expanded during development.

## 4. Proposed Solution

The proposed platform has three main user roles:

1. **Customer:** Searches for services, views provider details, requests a booking, and tracks its status.
2. **Service Provider:** Maintains a provider profile, lists services, manages availability, and responds to booking requests.
3. **Admin:** Reviews provider accounts, manages platform users and categories, monitors bookings, and handles complaints.

The initial scope focuses on service discovery and booking management. Online payment and live location tracking are considered future enhancements.

## 5. User Roles and Features

### Customer

- Register and sign in.
- Browse and search available service categories.
- View provider profiles, service descriptions, prices, and service areas.
- Request a service appointment.
- View booking status and booking history.
- Cancel a booking according to the final cancellation policy.
- Submit a review for an eligible completed booking.
- Raise a complaint and view in-app notifications.

### Service Provider

- Register and maintain a provider profile.
- Add, update, and manage service listings.
- Set service prices and service areas.
- Manage availability.
- View incoming booking requests.
- Accept or reject requests.
- Update the progress of accepted bookings.

### Admin

- View and manage customer and provider accounts.
- Review and approve provider profiles.
- Manage service categories.
- Monitor bookings.
- Review and handle complaints.

## 6. Technology Stack

The following stack is the **proposed implementation choice** and should be confirmed with the project mentor/team before development.

| Layer | Proposed technology | Purpose |
|---|---|---|
| Frontend | React | Building the user interface |
| Styling | Tailwind CSS | Responsive interface styling |
| Backend | Node.js | Server-side JavaScript runtime |
| API framework | Express.js | REST API routes and middleware |
| Database | PostgreSQL | Storing relational application data |
| Authentication | JSON Web Tokens (JWT) | Supporting authenticated sessions |
| API testing | Postman | Testing backend endpoints |

### Why these technologies?

- **React:** Supports reusable UI components and interactive pages.
- **Tailwind CSS:** Helps build consistent layouts with utility classes.
- **Node.js and Express.js:** Provide a JavaScript-based backend and REST API structure.
- **PostgreSQL:** Fits data that has clear relationships, such as users, providers, services, and bookings.
- **JWT:** Can be used to identify authenticated users; role and ownership checks must still be enforced by the backend.
- **Postman:** Helps test API requests and responses during development.

## 7. System Architecture

The proposed system follows a three-layer structure:

1. **Frontend:** React pages and components collect user input and display information.
2. **Backend:** Express routes, authentication middleware, and business logic validate requests and apply booking rules.
3. **Database:** PostgreSQL stores users, provider profiles, services, bookings, reviews, and related records.

The frontend communicates with the backend through HTTP requests to REST API endpoints. The backend reads from and writes to the database, then returns responses to the frontend, typically in JSON format.

![ServeEase System Architecture](diagrams/architecture.png)

## 8. Database Design

The initial relational database model may contain the following entities. The exact fields and relationships can be refined during implementation.

| Entity | Purpose |
|---|---|
| Users | Stores account details and role information |
| Provider Profiles | Stores provider-specific profile information |
| Service Categories | Groups similar services |
| Services | Stores services offered by providers |
| Bookings | Stores customer requests and booking status |
| Reviews | Stores customer feedback for completed bookings |
| Complaints | Stores issues raised by users |
| Notifications | Stores in-app notification records |

### Main relationships

- A user account has one role: Customer, Service Provider, or Admin.
- A service provider has a provider profile.
- A provider can list multiple services.
- A service belongs to a service category.
- A customer can create multiple bookings.
- A booking is associated with a customer and a selected service/provider.
- A completed booking may have one review.
- A user may raise complaints and receive notifications.

![ServeEase Database ER Diagram](diagrams/database-erd.png)

## 9. Booking Workflow

The initial booking lifecycle is:

1. Customer searches for a service.
2. Customer selects a provider/service and requests an appointment.
3. The system records the booking as **Requested**.
4. The provider reviews the request.
5. The provider accepts or rejects it.
6. If accepted, the provider updates the work status to **In Progress**.
7. After the service is finished, the provider marks it **Completed**.
8. The customer can submit a review for the completed booking.

![ServeEase Booking Workflow](diagrams/booking-workflow.png)

### Booking statuses

| Status | Meaning |
|---|---|
| Requested | Customer has submitted a booking request |
| Accepted | Provider has accepted the request |
| In Progress | Service work has started |
| Completed | Service work has finished |
| Rejected | Provider has rejected the request |
| Cancelled | Booking has been cancelled according to the applicable rules |

## 10. Functional Requirements

### Customer requirements

- Account registration and login.
- Service search and provider details.
- Booking request creation.
- Booking status and history.
- Review submission for eligible completed bookings.
- Complaint submission.

### Provider requirements

- Provider profile management.
- Service listing management.
- Availability management.
- Booking request management.
- Booking status updates.

### Admin requirements

- User and provider management.
- Provider approval workflow.
- Service category management.
- Booking monitoring.
- Complaint management.

## 11. Key Business Rules

These are proposed rules to guide implementation and should be reviewed with the mentor/team:

- A booking initially contains one selected service.
- Appointment slots are planned as fixed slots for the first version.
- The initial payment approach is Pay After Service; online payment is outside the first release.
- Only the provider associated with a booking can accept, reject, or update that booking.
- Only the customer associated with a completed booking can review it.
- A booking can have at most one review.
- The backend must enforce user roles and record ownership; hiding buttons in the frontend is not sufficient.
- The system should prevent overlapping accepted bookings for the same provider and appointment slot, including when requests are processed concurrently.
- Cancellation conditions and exact slot rules need to be finalised before implementation.

## 12. API Planning

The backend is expected to expose REST API endpoints. The endpoint names below are an initial planning guide, not implemented APIs.

| Area | Example endpoint | Purpose |
|---|---|---|
| Authentication | `POST /api/auth/register` | Create an account |
| Authentication | `POST /api/auth/login` | Authenticate a user |
| Services | `GET /api/services` | Browse services |
| Providers | `GET /api/providers/:id` | View provider details |
| Bookings | `POST /api/bookings` | Create a booking request |
| Bookings | `GET /api/bookings` | View bookings allowed for the signed-in user |
| Bookings | `PATCH /api/bookings/:id/status` | Update an authorised booking status |
| Reviews | `POST /api/bookings/:id/review` | Submit a review for an eligible booking |
| Complaints | `POST /api/complaints` | Submit a complaint |

Authentication, role checks, input validation, and ownership checks will be applied to protected endpoints.

## 13. Development Plan

| Phase | Planned work |
|---|---|
| 1. Project setup | Create repository, initialise frontend/backend projects, and configure environment files |
| 2. Database setup | Design schema, relationships, and migrations |
| 3. Authentication | Implement registration, login, and role-based access control |
| 4. Provider and service management | Build provider profiles and service listing features |
| 5. Availability and bookings | Implement availability, booking requests, and status transitions |
| 6. Reviews and complaints | Add reviews, complaints, and in-app notifications |
| 7. Integration | Connect frontend pages to backend APIs |
| 8. Testing and deployment | Test major workflows, fix issues, and prepare deployment |

The phases may be adjusted based on mentor feedback and team progress.

## 14. Testing Strategy

Testing will be performed throughout development.

- **API testing:** Verify request methods, responses, validation, and error handling using Postman.
- **Authentication testing:** Check registration, login, and access to protected endpoints.
- **Role testing:** Confirm customers, providers, and admins can only perform permitted actions.
- **Booking testing:** Check booking creation, acceptance, rejection, cancellation, and status changes.
- **Concurrency testing:** Verify that overlapping accepted bookings cannot be created for the same provider and slot.
- **Review testing:** Confirm that only the correct customer can review a completed booking and cannot submit multiple reviews for it.
- **UI testing:** Check forms, navigation, responsive layouts, and error messages.

## 15. Future Enhancements

The following features may be considered after the initial version:

- Online payment integration.
- Live provider location tracking.
- Real-time chat between customers and providers.
- Push notifications.
- Provider ratings and advanced search filters.
- More advanced appointment scheduling.

## 16. Current Repository Structure

The initial repository contains project documentation and diagram assets. Application code will be added in later development phases.

```text
ServeEase/
├── README.md
├── LICENSE
├── .gitignore
└── diagrams/
    ├── architecture.png
    ├── database-erd.png
    └── booking-workflow.png
```

### Planned code structure

```text
ServeEase/
├── README.md
├── frontend/
├── backend/
├── database/
├── diagrams/
└── .gitignore
```

---

**Note:** This README documents the proposed project plan. Technology choices, detailed database fields, cancellation rules, appointment-slot rules, and deployment decisions should be confirmed with the mentor/team. Features described here are planned and should not be considered implemented until the corresponding code is added and tested.
