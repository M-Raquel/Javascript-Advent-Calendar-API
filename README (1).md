# Overview

This software is a basic API for an advent calander programming challenge that will eventually become full-scale. 
The core concept is that it’s a backend service that releases one challenge per day based on the date. It gives each user a unique token for the challenge, they find a flag and submit it. It will track which challenges they 
have already completed. This API will give endpoints for retrieving challenges, submitting solutions, and viewing 
progress.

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

{Provide a link to your YouTube demonstration. It should be a 4-5 minute demo of the software running and a walkthrough of the code. Focus should be on sharing what you learned about the language syntax.}

[Javascript API Demo Video](http://youtube.link.goes.here)

# Development Environment

Express - Handles the routing, middleware, and server setup.
Dotenv - Abe to store secrets such as JWT keys and database URLs safely
bcrypt - Handles Password Hashing
Jsonwebtoken - Creates and verifies tokens for login sessions
MongoDB - A database library

I used Javascript, 

# Useful Websites

- [Developer Mozilla](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript)
- [ExpressJS Crash Course](https://www.youtube.com/watch?v=SccSCuHhOw0)
- [Official Express.js Documentation (Routing, Middleware, Error Handling)](https://expressjs.com/)
- [Official Node.js Documentation (runtime, async/await, errors)](https://nodejs.org/docs/latest/api/)
- [Node Installation](https://nodejs.org/en)
- [bcrypt (password hashing)](https://www.npmjs.com/package/bcrypt)
- [Jsonwebtoken (JWT creation and verification)](https://www.npmjs.com/package/jsonwebtoken)
- [MDN Web Docs (try/catch)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch)


# Future Work

{Make a list of things that you need to fix, improve, and add in the future.}

- Admin Routes
- Leaderboards
- Hints
- Progress aggregation
- Database models
- Complex validation
- Full CRUD for challenges
- A fontend
