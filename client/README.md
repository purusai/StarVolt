# StarVolt Solutions — MERN Starter

A full-stack home appliance repair and service management platform built with **React, TypeScript, Express, Node.js, and MongoDB**.

The project includes a customer-facing website, service request system, owner dashboard, and technician management functionality.

## Tech Stack

### Frontend
- React
- TypeScript
- Vite
- React Router
- Lucide React
- Inline CSS styling

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- JWT authentication
- HTTP-only authentication cookies

## Requirements

- Node.js 20+
- npm
- MongoDB local instance or MongoDB Atlas
- Two terminal windows

## 1. Backend Setup

Open your first terminal:

```bash
cd server
```

Create your environment file:

```bash
cp .env.example .env
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Configure the following variables in `server/.env`:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CLIENT_ORIGIN=http://localhost:5173

OWNER_NAME=Your Name
OWNER_EMAIL=admin@example.com
OWNER_PASSWORD=your_secure_password
```

The server creates the initial owner account during startup if it does not already exist.

## 2. Frontend Setup

Open a second terminal:

```bash
cd client
```

Create your environment file:

```bash
cp .env.example .env
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the Vite development URL:

```text
http://localhost:5173
```

## Initial Owner Account

The initial owner account is configured through the backend environment variables:

- `OWNER_NAME`
- `OWNER_EMAIL`
- `OWNER_PASSWORD`

Change the bootstrap password immediately after setup.

**Security:** Never commit `.env` files, credentials, JWT secrets, or database connection strings to Git.

## Included Functionality

### Public Website
- Responsive homepage
- Appliance service categories
- Service price catalogue
- Repair and servicing request form
- Customer-facing service information
- WhatsApp click-to-chat integration
- Contact and service enquiry links

### Owner Dashboard
- Owner authentication
- Dashboard overview
- Customer management
- Service request management
- Request status updates
- Technician management
- Technician account creation

### Technician Dashboard
- Technician authentication
- Assigned job listing
- Assigned request details
- Job status management

### Backend and API
- Public service API
- Authentication and authorization
- Customer and service request management
- MongoDB data models
- Request validation and rate limiting
- Role-based access control

## Public Assets

The frontend stores static images and other public resources inside:

```text
client/public/
```

Current available assets:

| File | Purpose |
|---|---|
| `ac.avif` | Air conditioner |
| `double-door-refrigerator.jpg` | Refrigerator |
| `fridge.jpg` | Refrigerator |
| `fridge2.jpg` | Refrigerator |
| `geyser.png` | Geyser |
| `geyserpic.webp` | Geyser |
| `starvoltlogo.png` | Brand logo |
| `tv.jpg` | Television |
| `washing-machine.jpg` | Washing machine |
| `washing-machine2.jpg` | Washing machine |

### Using Public Images

Reference public assets directly from the website root.

Example:

```tsx
<img
  src="/ac.avif"
  alt="Air conditioner servicing"
  loading="lazy"
/>
```

Do not include `/public/` in the image URL.

For example:

```tsx
// Correct
<img src="/ac.avif" alt="Air conditioner" />

// Incorrect
<img src="/public/ac.avif" alt="Air conditioner" />
```

## Project Structure

```text
starvolt-services/
│
├── client/
│   ├── public/
│   │   ├── ac.avif
│   │   ├── double-door-refrigerator.jpg
│   │   ├── fridge.jpg
│   │   ├── fridge2.jpg
│   │   ├── geyser.png
│   │   ├── geyserpic.webp
│   │   ├── starvoltlogo.png
│   │   ├── tv.jpg
│   │   ├── washing-machine.jpg
│   │   └── washing-machine2.jpg
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── types/
│   │   ├── App.tsx
│   │   └── main.tsx
│   │
│   ├── .env.example
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
│
└── server/
    ├── src/
    │   ├── config/
    │   ├── middleware/
    │   ├── models/
    │   ├── routes/
    │   ├── utils/
    │   └── index.ts
    │
    ├── .env.example
    ├── package.json
    └── tsconfig.json
```

*Note: The structure above represents the intended project organization. Additional files may exist as development continues.*

## Important Implementation Notes

This project is a functional development starter and should not be considered a fully audited production application.

Before deploying to production, address the following:

### Security
- Configure HTTPS.
- Use strong JWT secrets and secure cookie settings.
- Review CORS and CSRF protection.
- Validate and sanitize all incoming data.
- Implement CAPTCHA or equivalent bot protection.
- Review owner and technician permissions.

### Infrastructure
- Configure MongoDB backups.
- Add application monitoring and error logging.
- Configure production environment variables.
- Set up reliable file storage if image uploads are introduced.
- Configure deployment and domain settings.

### Communication
- WhatsApp currently uses click-to-chat links.
- Automatic WhatsApp message synchronization requires WhatsApp Business API integration.
- Email notifications require an email provider and corresponding backend integration.

### Customer Reviews
- Reviews are represented in the database model.
- A verified review collection and invitation workflow remains a follow-up feature.
- Do not publish sample testimonials as genuine customer feedback.

### Privacy and Data Management
- Establish a privacy policy.
- Define data retention and deletion procedures.
- Protect customer contact information.
- Restrict access to customer and service records according to user roles.

## Development Roadmap

Potential improvements for future releases:

- Online service request tracking
- Automated WhatsApp notifications
- Email notifications
- Technician assignment workflow
- Customer review and rating system
- Image upload for appliance issues
- Advanced dashboard analytics
- Service request history
- Invoice generation
- Payment gateway integration
- Production monitoring and audit logs
