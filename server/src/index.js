import http from 'node:http';
import app from './app.js';
import {connectDatabase} from './store.js';
const port=process.env.PORT||4000;
try{const connected=await connectDatabase(process.env.MONGODB_URI);console.log(connected?'MongoDB connected':'Starting with demo in-memory data (set MONGODB_URI for MongoDB persistence)');}catch(e){console.error('MongoDB connection failed:',e.message);process.exit(1);}
http.createServer(app).listen(port,()=>console.log(`TripLead API running at http://localhost:${port}`));
