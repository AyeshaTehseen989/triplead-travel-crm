# TripLead — Travel Enquiry & Booking CRM

A portfolio project inspired by the product workflows described on Thrivia's public website and its Founding Software Engineering Internship brief. TripLead is an original demo implementation, not affiliated with Thrivia and not a copy of its source code.

## Product problem
Indian tour operators receive enquiries across Instagram, WhatsApp, website forms and ads. TripLead demonstrates a unified lead pipeline so organisers can capture a traveller, track trip interest and budget, move the lead through a sales stage, and keep follow-ups visible.

## Features
- Responsive React dashboard with pipeline columns (New, Contacted, Qualified, Booked).
- Lead capture form with source, trip, traveller count, estimated budget and notes.
- Search and status filtering.
- Lead status updates and detail view.
- Dashboard metrics for enquiries, qualified leads, pipeline and confirmed booking value.
- Follow-up queue preview.
- Node.js REST API with validation and CRUD endpoints.
- MongoDB/Mongoose persistence when `MONGODB_URI` is configured; seeded in-memory demo mode otherwise.
- Automated API tests using Node's built-in test runner.

## Tech stack
React 18, Vite, Node.js HTTP REST API, MongoDB, Mongoose, CSS, Node test runner.

## Run locally
Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open http://localhost:5173. API runs at http://localhost:4000.

Without MongoDB, the backend uses sample data in memory. Changes are not persisted after the server restarts. For persistent data, install dependencies and set the `MONGODB_URI` environment variable to a MongoDB connection string before starting the server. The Mongoose model and adapter are included.

## Test and build
```bash
npm test
npm run build
```

## API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health and database mode |
| GET | `/api/leads?q=&status=` | Search/filter leads |
| POST | `/api/leads` | Create a lead |
| PATCH | `/api/leads/:id` | Update status, notes or follow-up |
| DELETE | `/api/leads/:id` | Delete a lead |
| GET | `/api/metrics` | Dashboard metrics |

## Important scope notes
- Instagram and WhatsApp are represented as lead-source labels and demo data. Real Meta messaging integrations require Meta app setup, business verification, approved permissions, webhook endpoints and access tokens; this project does not send real messages.
- Payment collection is not connected. Budget and booking values are demo CRM fields, not payment processing.
- Authentication, role-based permissions, production deployment, audit logs and automated messaging are future production-hardening work.
- All people, trips and financial figures in the seed data are fictional.

## Research notes
See [PRODUCT_BRIEF.md](./PRODUCT_BRIEF.md) for the Thrivia website research summary and the scope decisions made for this independent portfolio project.

## Suggested next iterations
1. Add authentication and organiser/team roles.
2. Add Trip and Departure models with seat capacity per batch.
3. Add scheduled follow-up jobs and notification delivery.
4. Add a real WhatsApp Cloud API webhook integration in a sandbox.
5. Add booking, deposit and balance records with a Razorpay test-mode checkout.
6. Add integration tests against a disposable MongoDB instance.

## Portfolio note
A good walkthrough is: create a new enquiry → filter it by source → qualify it → mark it booked → inspect how the dashboard metrics change. Explain the API validation, data model, and the MongoDB/in-memory adapter choice.
