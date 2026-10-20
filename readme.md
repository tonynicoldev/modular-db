# Separation of concerns
Up to now, your code has been written in a single file. When the application becomes more realistic, this file will become very large, complex and difficult to maintain as it has business logic, all the routes and their code and all the database functionality.

This demo focusses on modularising your code. The database code is moved into a separate file and accessed by calling functions; no sql in app.js. App.js is just basically a startup / initialisation / bootstrap file

The demo shows the namesRouter.js code importing only two database functions rather than the whole exported object and the database.js showing the alternative approach of importing the whole object.

## Routes
An API can have many routes. When the API handles more than one domain, the routes should be modularised into domains. In this basic demo I have created two domains: **names** and **system**.

The **names** domain is associated with getting information about customer / student names whereas the **system** domain is a no value set of endpoints returning some pretend information about the system

### names endpoints
**Note**: all endpoints must start with /api/names i.e. the domain. These are mounted in the router  
Each domain has its own router which is exported to make it available. They are mounted in app.js

Get all names from the names route  
GET http://localhost:3000/api/names

Get mean of all ages in the table in names route  
GET http://localhost:3000/api/names/ages/mean

Get names domain message just for the sake of adding another route  
GET http://localhost:3000/api/names/message

### system endpoints
**Note**: all endpoints must start with /api/system to indicate it is an api and the domain is system

Get pretend system status from the system route  
GET http://localhost:3000/api/system/status

Get system version number  
GET http://localhost:3000/api/system/version

Get system domain message just for the sake of adding another route  
GET http://localhost:3000/api/system/message

## Database
All references to the database are in the database.js file. This keeps all database code in one place. That makes it more maintainable as the code isn't all over the place, and if necessary, the code can be swapped for another file if a change in database technology is made - e.g. MySql to Postgres or MongoDb

All database interaction is exposed as an object with appropriate methods available to carry out the database actions in a non-dbms specific manner

The database object is imported from database.js where needed. In this case app.js bootstraps the system so creates a connection from the app to the database and checks it is running and available for use.

It is also imported into the names router as the paths call database related functions 

