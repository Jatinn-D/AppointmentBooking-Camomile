# Appointment Booking - Camomile Health Care

<!-- run-locally:start -->
## Run it on your computer

This project has 2 parts. Start each one in its own terminal.

### backend

```bash
cd backend
npm install
npm run dev
```

The server starts on http://localhost:5000.

Before starting, create a `.env` file in this folder with: `GOOGLE_CLIENT_ID`, `JWT_SECRET`, `MONGO_URI`, `PRACTO_API_KEY`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`.

Needs a MongoDB database (local MongoDB or a free MongoDB Atlas URL).

### frontend

```bash
cd frontend
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

You need [Node.js](https://nodejs.org) installed.
<!-- run-locally:end -->
