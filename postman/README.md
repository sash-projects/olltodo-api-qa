# Postman API Tests – Olltodo

This folder contains a Postman collection for API testing of the Olltodo Django Ninja backend.

## Files

- `Olltodo_API_Testing.postman_collection.json` – API test collection
- `Olltodo_Local.postman_environment.json` – local environment with `baseUrl`

## How to run manually in Postman

1. Start the Django backend:

```bash
cd Olltodo
python manage.py runserver 127.0.0.1:8000
```

2. Open Postman.
3. Import both files from this folder.
4. Select `Olltodo Local Environment`.
5. Run the collection.

## What is tested

- Swagger documentation availability
- OpenAPI schema availability
- Key API endpoints in schema
- Protected endpoints without authentication
- Invalid payload handling
- Unknown route handling

## How to run with Newman

```bash
npm run test:postman
```

The backend should be running before executing Newman tests.
