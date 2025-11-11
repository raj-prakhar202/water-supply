Water Supply Management System :-
A full stack MERN application designed to manage water supply requests, track delivery status, and simplify overall operations. The project provides an admin interface as well as a simple user-facing flow.

Features:-
1. Create and manage water supply requests
2. Role-based flow for admin and users
3. Real-time request status updates
4. Secure login and authentication
5. Dashboard with summarized data
6. Clean UI built with React

Tech Stack:- 
~Frontend: React, Axios, React Router
~Backend: Node.js, Express.js
~Database: MongoDB
~Authentication: JWT
~Other: dotenv, bcrypt, Mongoose

Folder Structure:- 
/client
  /src
    components/
    pages/
    utils/
    App.js
    index.js

/server
  config/
  controllers/
  models/
  routes/
  server.js
  .env (not pushed to git)

Installation and Setup:-

1. Clone the repository:-
git clone https://github.com/your-username/water-supply-project.git
cd water-supply-project

2. Install dependencies:-
cd client
npm install

cd server
npm install

3. Environment Variables:-
Create a .env file inside the server folder and add:-
MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000

4. Start the project:-
Run server:-
cd server
npm run dev

Run client:-
cd client
npm start

5. Access the project:-
Open the browser:-
http://localhost:3000

API Endpoints (Sample):-
Auth:-

Method	      Endpoint	         Description
POST	    /api/auth/register	  Register user
POST	    /api/auth/login	          Login

Requests:-

Method	      Endpoint	          Description
POST	     /api/requests	    Create new request
GET	       /api/requests	      Get all requests
PATCH	     /api/requests/:id	Update request status


Screenshots:-
Add screenshots here later if needed.
Example:-
![Home Page](./screenshots/home.png)


Future Enhancements:-

1. Analytics dashboard
2. Role-based admin panel
3. Notification system
4. Payment integration

License:-
This project is open source and free to use.

