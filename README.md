# Student Management System

A simple backend application built with Node.js and Express.js to manage student records without using a database. Student data is stored in a local JSON file using the fs module.

## Features

- RESTful API for managing student records
- CRUD operations: Create, Read, Update, Delete
- Data persistence using JSON file
- No database required

## Student Fields

- id: Unique identifier (auto-generated)
- name: Student's name
- email: Student's email address
- course: Student's course

## API Endpoints

- `POST /students` - Add a new student
- `GET /students` - Get all students
- `GET /students/:id` - Get a student by ID
- `PUT /students/:id` - Update a student by ID
- `DELETE /students/:id` - Delete a student by ID

## Installation

1. Navigate to the project directory:
   ```
   cd Project/SMS
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the server:
   ```
   npm start
   ```

The server will run on http://localhost:3000

## Usage

Use tools like Postman or curl to interact with the API.

Example requests:

- Add a student:
  ```
  POST /students
  Body: { "name": "John Doe", "email": "john@example.com", "course": "Computer Science" }
  ```

- Get all students:
  ```
  GET /students
  ```

- Get a specific student:
  ```
  GET /students/1
  ```

- Update a student:
  ```
  PUT /students/1
  Body: { "name": "Jane Doe", "email": "jane@example.com", "course": "Mathematics" }
  ```

- Delete a student:
  ```
  DELETE /students/1
  ```