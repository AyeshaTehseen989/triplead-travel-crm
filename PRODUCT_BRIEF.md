# Product brief: TripLead

## Research basis: Thrivia public website (reviewed 3 Dec 2026)
Thrivia's public site describes a platform for Indian tour operators, trek leaders, retreat and event hosts. Its public product pages describe a combined workflow for Instagram/WhatsApp/website enquiries, lead capture and pipeline, follow-up nudges, trip/departure pages, booking and deposit/balance tracking, guest lists and check-in. It also describes team roles and Meta ad attribution. Source: https://www.thrivia.io/ and https://www.thrivia.io/about.

## Job-description alignment
The Founding Software Engineering Internship asks for full-stack feature delivery, working in a MERN codebase, backend APIs and database models, UI/UX implementation, testing and ownership. TripLead demonstrates a focused slice of that product problem with React, Express, MongoDB/Mongoose support, REST endpoints and tests.

## Deliberate MVP scope
Included: unified lead records, source attribution, trip interest, traveller count, budget, status pipeline, lead search/filter, dashboard metrics, follow-up queue preview, API validation and CRUD.

Not integrated: real Meta/WhatsApp messaging, AI auto-replies, Razorpay collection, real scheduled notifications, authentication/team permissions, QR ticketing, production deployment. These need credentials, external approval, additional design and security work.

## Product decisions
- Lead is the central entity in the MVP; trips, departures and bookings are represented as text/status/budget rather than full domain models.
- Sample data is fictional.
- MongoDB is enabled by setting MONGODB_URI; without it, seeded in-memory demo mode is used.
- The application is an independent portfolio exercise and is not affiliated with Thrivia.
