# k6 Performance Testing

This repository contains performance testing scripts written with **k6** for two API performance testing scenarios.

## Tech Stack

* k6
* JavaScript (ES6)

---

## Video Demonstration


https://github.com/user-attachments/assets/9d1f5b8c-c23d-4fa5-b473-905973ee6174




# Scenario 1 – Daily Finance API Performance Test

### Report
<img width="1047" height="887" alt="image" src="https://github.com/user-attachments/assets/02f991f2-2b5b-4996-ad3f-1b3ed1f0296d" />

### APIs Tested

| Method | Endpoint          |
| ------ | ----------------- |
| POST   | `/api/auth/login` |
| GET    | `/api/user/users` |
| GET    | `/api/user/:id`   |

### Test Workflow

1. Login as Admin.
2. Extract the authentication token.
3. Fetch all users.
4. Randomly select a user.
5. Search the selected user by ID.
6. Print:

   * User ID
   * Name
   * Email
   * Phone Number
7. Print response time for each API.

### API Tags

* Admin Login API
* Get All Users API
* Get User By ID API

### Validations

* Login response status is **200**
* User list response status is **200**
* User details response status is **200**
* Selected user ID matches searched user ID

### Thresholds

| API                | Threshold     |
| ------------------ | ------------- |
| Admin Login API    | p(95) < 600ms |
| Get All Users API  | p(95) < 800ms |
| Get User By ID API | p(95) < 600ms |

---

# Scenario 2 – DemoQA BookStore Performance Test
### Report
<img width="1122" height="827" alt="image" src="https://github.com/user-attachments/assets/d274ecec-dc24-46a1-b18a-9484c322de42" />


### API Tested

GET

```
https://demoqa.com/BookStore/v1/Books
```

### Load Pattern

| Stage              | Duration |
| ------------------ | -------- |
| Ramp up to 10 VUs  | 20s      |
| Stay at 10 VUs     | 30s      |
| Ramp up to 25 VUs  | 20s      |
| Stay at 25 VUs     | 30s      |
| Ramp down to 0 VUs | 20s      |

### Validations

* Response status is **200**
* Response body contains books
* Response time is below **600ms**

### Thresholds

* 95% of requests complete within **600ms**
* Failed request rate remains below **1%**

### Output

The script prints the total number of books returned by the API.

---

# Running the Tests

Run Question 1:

```bash
k6 run question1.js
```

Run Question 2:

```bash
k6 run question2.js
```

---

# Expected Results

* API response status validation
* API response time logging
* Random user selection and verification
* User information printed to the console
* Total number of books printed
* Threshold evaluation after test completion

---
