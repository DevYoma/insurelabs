# InsureLab

A simulated motor insurance application built as a practical learning project.

InsureLab explores how motor insurance workflows operate, from vehicle registration and quotation generation to underwriting, policy management, payments and claims processing.

## Project Objectives

- Learn Angular by building a complete application.
- Understand motor insurance concepts and workflows through implementation.
- Improve practical AI-assisted software development skills using Antigravity.

## Technology Stack

| Area            | Technology                        |
| --------------- | --------------------------------- |
| Frontend        | Angular, TypeScript, Tailwind CSS |
| Initial Backend | ElysiaJS, TypeScript              |
| Future Backend  | C#, ASP.NET Core Web API          |
| Database        | PostgreSQL (Neon)                 |
| ORM             | Drizzle ORM                       |
| Authentication  | Better Auth                       |
| Payments        | Paystack (Test Mode)              |
| Email           | Brevo                             |
| File Storage    | Cloudflare                        |
| Future ML       | Python                            |

## Application Roles

- **Customer:** Manages vehicles, quotations, policies, wallet and claims.
- **Underwriter:** Reviews and evaluates insurance quotations.
- **Claims Officer:** Reviews and processes submitted claims.
- **Administrator:** Manages users, staff, pricing configurations and application operations.

## Core Modules

1. Authentication and user management
2. Customer and vehicle management
3. Quotation and premium calculation
4. Underwriting
5. Policy management
6. Wallet and payments
7. Claims management
8. Administration and notifications

## Architecture

InsureLab starts as a modular monolith with one Angular application, one ElysiaJS backend and one PostgreSQL database.

The backend will progressively introduce ASP.NET Core implementations as part of the learning process. The migration must preserve existing API contracts and avoid having two competing implementations of the same business operation.

## Getting Started

### Prerequisites

- Node.js and npm
- Git
- PostgreSQL database (Neon)
- Angular CLI
- An IDE or code editor

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd insurelab
```

Install dependencies in the relevant frontend and backend directories:

```bash
npm install
```

Configure the environment variables using the relevant `.env.example` files.

Start the frontend and backend using their configured development scripts.

> Exact commands will be updated when the application structure and package scripts are established.

<!--
## Environment Variables

Expected configuration includes:

- Database connection URL
- Authentication secrets
- Paystack test credentials
- Brevo API credentials
- Cloudflare storage credentials
- Frontend API base URL

Never commit actual credentials or secrets to version control.

## Project Documentation

| Document                | Description                                     |
| ----------------------- | ----------------------------------------------- |
| PROJECT_SPECS.md        | Project overview and objectives                 |
| OUT_OF_SCOPE.md         | Excluded features                               |
| INSURANCE_DOMAIN.md     | Insurance concepts                              |
| BUSINESS_LOGIC.md       | Business rules                                  |
| PAGES_AND_COMPONENTS.md | Frontend pages and components                   |
| USER_FLOWS.md           | User journeys                                   |
| DATABASE_SCHEMA.md      | Database design                                 |
| API.md                  | API specification                               |
| ARCHITECTURE.md         | Technical architecture                          |
| SECURITY.md             | Security requirements                           |
| TASKS_AND_TESTING.md    | Implementation roadmap                          |
| AGENTS.md               | Application roles and AI development guidelines |
| LEARNING_LOG.md         | Learning record                                 |
| DAILY_UPDATES.md        | Daily development updates                       |
| DESIGN_SYSTEM.md        | Visual design guidelines                        |
-->

## Important Note

InsureLab is an educational simulation. It does not provide real insurance coverage, issue legally binding insurance policies or process actual insurance settlements.

