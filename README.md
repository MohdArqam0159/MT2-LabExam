# MT2-LABEXAM – Campus Canteen Ordering Application

## Technology
- Node.js
- Express.js
- MongoDB

## Files
- `expressApp.js` – Express API for Q1–Q4.
- `canteen.mongodb.js` – MongoDB queries for Q5–Q9.
- `screenshots/` – Store practical screenshots here.

## Run Express
1. Open this folder in VS Code.
2. Open the terminal.
3. Run `npm install`.
4. Run `npm start`.
5. Visit `http://localhost:5000/`.

## Routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/` | Welcome HTML |
| GET | `/timings` | Canteen timings |
| GET | `/dishes` | All dishes |
| GET | `/dishes?category=Snacks` | Filter by category |
| GET | `/dishes/:id` | Find dish by ID |
| POST | `/dishes` | Add a dish |
| PUT | `/dishes/:id` | Update a dish |
| DELETE | `/dishes/:id` | Delete a dish |

Use Postman Body → raw → JSON for POST and PUT requests.

## Sample POST body

```json
{
  "id": 7,
  "name": "Veg Sandwich",
  "cuisine": "Western",
  "category": "Snacks",
  "price": 65,
  "quantityAvailable": 30
}
```

## MongoDB
Open `canteen.mongodb.js` in mongosh or MongoDB Compass and execute the queries in order. Run the initial `insertMany()` setup only once to avoid duplicate records.

Part A uses an in-memory JavaScript array. Part B uses MongoDB separately.
