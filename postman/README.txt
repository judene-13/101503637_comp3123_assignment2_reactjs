PHASE 3 POSTMAN TESTS

1. Start Docker MongoDB and the backend (npm start).
2. Import the JSON collection into Postman.
3. Select the collection and click Run (Collection Runner). Run all requests in order, one iteration. No environment is needed.
4. Review actual results and capture screenshots without exposing JWTs.
5. Each run creates two unique synthetic accounts and deletes the test employees at the end. Test user accounts remain in MongoDB.
6. Do not export or commit populated token variables. The supplied JSON has blank tokens.

Expected API format: login returns token, create returns employee._id, list/search return {employees: [...]}. Foreign employee operations return 404. These assumptions match the supplied controller and prior assignment instructions; the collection has not been run against your local backend. Upload and rate-limit tests will be added after those features are implemented.
