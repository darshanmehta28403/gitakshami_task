# Employee Directory

A small full stack employee directory. The frontend is built with React and Vite; the backend is an Express API that stores employee records in MongoDB.

## Project structure

```text
backend/   Express API, MongoDB connection, routes, controllers, and data model
frontend/  React app with the dashboard and add employee form
```

### Backend

The backend connects to MongoDB using `MONGO_URI`, then exposes CRUD endpoints under `/users`. It uses port `3000` by default. The frontend is configured to call `http://localhost:3500`, so use `PORT=3500` when running both parts together.

Employee records have these fields:

| Field | Description |
| --- | --- |
| `employeeCode` | Unique employee identifier |
| `employeeName` | Employee name |
| `email` | Email address |
| `mobile` | Mobile number, exactly 10 characters |
| `department` | Department name |
| `status` | Employee status, such as `Active` |

### Frontend

The frontend provides a home/dashboard route (`/`) and an add employee route (`/add`). It uses Axios to call the backend and React Router for navigation. The API base URL is currently set in `frontend/src/apis/axios.js` to `http://localhost:3500`. The dashboard requests employees, but its current list-rendering code does not display the returned rows; use the direct API examples below to confirm records were saved.

## Requirements

- Node.js 18 or later and npm
- A reachable MongoDB database, either local MongoDB or MongoDB Atlas

## Run the full app

Install and start each part in its own terminal. Start MongoDB first, or make sure your Atlas database is reachable.

### 1. Configure and start the backend

From the repository root:

```sh
cd backend
npm install
```

Create `backend/.env` with your MongoDB connection string:

```env
MONGO_URI=mongodb://127.0.0.1:27017/employee_directory
PORT=3500
```

For MongoDB Atlas, replace the local URI with your Atlas connection string. Make sure the database user and network access are configured in Atlas.

Start the API:

```sh
npm run dev
```

Leave this terminal running. You should see `Listening on: 3500`.

### 2. Start the frontend

Open a second terminal at the repository root:

```sh
cd frontend
npm install
npm run dev
```

Open the local URL Vite prints, usually `http://localhost:5173`. Keep the backend running on port 3500 so the frontend can reach it.

### 3. Try the app

Open the dashboard, then use **Add +** to open the employee form. Enter an employee code, name, email, 10-character mobile number, department, and status, then submit. The dashboard requests its employee list from `GET /users` when it loads. You can verify creates and other changes directly through the API, since the current dashboard does not render the returned employee rows.

## Test the backend directly

You can exercise the API independently of the frontend with curl, Postman, or another HTTP client. These examples assume the backend is running on port 3500.

### List all employees

```sh
curl http://localhost:3500/users
```

An empty database returns a successful response with an empty `data` array.

### Create an employee

```sh
curl -X POST http://localhost:3500/users \
  -H "Content-Type: application/json" \
  -d '{"employeeCode":"EMP001","employeeName":"Alex Morgan","email":"alex@example.com","mobile":"9876543210","department":"Engineering","status":"Active"}'
```

The response includes the created employee and its MongoDB `_id`. Copy that `_id` and replace `<USER_ID>` below.

### Get one employee

```sh
curl http://localhost:3500/users/<USER_ID>
```

### Update an employee

```sh
curl -X PUT http://localhost:3500/users/<USER_ID> \
  -H "Content-Type: application/json" \
  -d '{"status":"Inactive"}'
```

### Delete an employee

```sh
curl -X DELETE http://localhost:3500/users/<USER_ID>
```

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/users` | List employees |
| GET | `/users/:id` | Get one employee by MongoDB ID |
| POST | `/users` | Create an employee |
| PUT | `/users/:id` | Update an employee |
| DELETE | `/users/:id` | Delete an employee |

## Troubleshooting

- **Database connection fails:** check that MongoDB is running and `MONGO_URI` is correct. For Atlas, check the database credentials and allowed network addresses.
- **Frontend cannot reach the API:** check that the backend is running on port `3500`. If you change the backend port, also update the base URL in `frontend/src/apis/axios.js`.
- **Create request fails:** confirm `employeeCode` is unique and `mobile` contains exactly 10 characters.

## Testing status

The backend's `npm test` script is currently a placeholder; automated tests are not configured. Use the API examples above for a manual smoke test.
