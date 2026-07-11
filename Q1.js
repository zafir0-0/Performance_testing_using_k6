import http from 'k6/http';
import { check, sleep } from 'k6';
// import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";



const base_url = "https://dailyfinanceapi.roadtocareer.net";

const adminCredentials = {
    email: "admin@test.com",
    password: "admin123",
};

export const options = {
    vus: 1,
    iteration: 1,
    thresholds: {
        'http_req_duration{name:Admin Login API}': ['p(95)<600'],
        'http_req_duration{name:Get All Users API}': ['p(95)<800'],
        'http_req_duration{name:Get User By ID API}': ['p(95)<600'],
    },
};

export default function () {

    // ==========================
    // 1. Admin Login
    // ==========================

    const loginPayload = JSON.stringify(adminCredentials);

    const loginHeaders = {
        'Content-Type': 'application/json',
    };

    const loginRes = http.post(
        `${base_url}/api/auth/login`,
        loginPayload,
        {
            headers: loginHeaders,
            tags: { name: 'Admin Login API' },
        }
    );

    console.log(`Admin Login API Response Time: ${loginRes.timings.duration} ms`);

    check(loginRes, {
        'Login API status is 200': (r) => r.status === 200,
        'Login token exists': (r) => r.json('token') !== undefined,
    });

    const token = loginRes.json('token');

    // ==========================
    // 2. Get All Users
    // ==========================

    const authHeaders = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
    };

    const usersRes = http.get(
        `${base_url}/api/user/users`,
        {
            headers: authHeaders,
            tags: { name: 'Get All Users API' },
        }
    );

    console.log(`Get All Users API Response Time: ${usersRes.timings.duration} ms`);

    check(usersRes, {
        'User List API status is 200': (r) => r.status === 200,
    });

    const users = usersRes.json();

    // Randomly select one user
    const randomIndex = Math.floor(Math.random() * users.length);
    const selectedUser = users[randomIndex];

    // ==========================
    // 3. Get User By ID
    // ==========================

    const userRes = http.get(
        `${base_url}/api/user/${selectedUser._id}`,
        {
            headers: authHeaders,
            tags: { name: 'Get User By ID API' },
        }
    );

    console.log(`Get User By ID API Response Time: ${userRes.timings.duration} ms`);

    check(userRes, {
        'User Details API status is 200': (r) => r.status === 200,
        'Selected user id matches searched user id': (r) =>
            r.json('_id') === selectedUser._id,
    });

    const user = userRes.json();

    console.log("Selected User Information");
    console.log(`ID: ${user._id}`);
    console.log(`Name: ${user.firstName} ${user.lastName}`);
    console.log(`Email: ${user.email}`);
    console.log(`Phone Number: ${user.phoneNumber}`);

    sleep(1);
}

// export function handleSummary(data) {
//   return {
//     "./reports/report.html": htmlReport(data),
//   };
// }