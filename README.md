# Overview

This software is a basic API for an advent calander programming challenge that will eventually become full-scale. The core concept is that it’s a backend service that releases one challenge per day based on the date. It gives each user a unique token for the challenge, they find a flag and submit it. It will track which challenges they have already completed. This API will give endpoints for retrieving challenges, submitting solutions, and viewing progress. Currently, it only contains the login verification and tokens.

I created this software to delve into backend development and further my understanding of Javascript. I wanted to create a basic API that helped me practice with several of the following aspects. 
- Node.js fundamentals
- Express routing
- Middleware
- JWT authentication
- Hashing passwords
- Handling JSON
- Basic data storage
- Clean API design
There is room for improvement and expansion that I will be working on in future updates.
Here's a video of how my software runs and how to test the API
[Javascript API Demo Video](https://www.youtube.com/watch?v=WQ-fS9VGAOw)

# Development Environment

Express - Handles the routing, middleware, and server setup.
Dotenv - Abe to store secrets such as JWT keys and database URLs safely
bcrypt - Handles Password Hashing
Jsonwebtoken - Creates and verifies tokens for login sessions
MongoDB - A database library

The language I used was Javascript.

# Useful Websites

- [Developer Mozilla](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript)
- [ExpressJS Crash Course](https://www.youtube.com/watch?v=SccSCuHhOw0)
- [Official Express.js Documentation (Routing, Middleware, Error Handling)](https://expressjs.com/)
- [Express.js routing)](https://expressjs.com/en/guide/routing.html)
- [Official Node.js Documentation (runtime, async/await, errors)](https://nodejs.org/docs/latest/api/)
- [Node Installation](https://nodejs.org/en)
- [Nodemon](https://www.npmjs.com/package/nodemon)
- [bcrypt (password hashing)](https://www.npmjs.com/package/bcrypt)
- [Jsonwebtoken (JWT creation and verification)](https://www.npmjs.com/package/jsonwebtoken)
- [MDN Web Docs (try/catch)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch)

# AI Disclaimer
I used Microsoft Copilot as a support tool while developing this Advent Calendar API. My use of AI focused on learning, debugging, and clarifying concepts rather than generating finished code. Copilot helped me understand error messages, troubleshoot my MongoDB connection setup, and identify why my environment variables were not loading correctly. It also assisted me in reviewing best practices for structuring Express routes and organizing controller logic.

When I asked for help with MongoDB, Copilot guided me through diagnosing missing installations, checking my connection string, and confirming that my .env file was being read properly. I wrote all final code myself and made sure I understood each part before integrating it into the project. In the overal process, AI acted as a learning resource similar to documentation or a tutor.

# Future Work
In the future I'd like to add the following to this project.
- Admin Routes
- Leaderboards
- Hints
- Progress aggregation
- Database models
- Complex validation
- Full CRUD for challenges
- A fontend
