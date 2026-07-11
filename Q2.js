import http from 'k6/http';
import { check, sleep } from 'k6';

// import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";


const base_url = 'https://demoqa.com';

export const options = {
    stages: [
        { duration: '20s', target: 10 }, // Ramp up to 10 VUs
        { duration: '30s', target: 10 }, // Stay at 10 VUs
        { duration: '20s', target: 25 }, // Ramp up to 25 VUs
        { duration: '30s', target: 25 }, // Stay at 25 VUs
        { duration: '20s', target: 0 },  // Ramp down to 0 VUs
    ],

    thresholds: {
        http_req_duration: ['p(95)<600'],
        http_req_failed: ['rate<0.01'],
    },
};

export default function () {

    // Get Books API
    const booksRes = http.get(
        `${base_url}/BookStore/v1/Books`
    );

    // Print response time
    console.log(`Books API Response Time: ${booksRes.timings.duration} ms`);

    // Parse response body
    const responseBody = booksRes.json();

    // Print total books
    console.log(`Total Books: ${responseBody.books.length}`);

    // Validate response
    check(booksRes, {
        'Status is 200': (r) => r.status === 200,
        'Response contains books': (r) =>
            r.json('books').length > 0,
        'Response time < 600ms': (r) =>
            r.timings.duration < 600,
    });

    sleep(1);
}

// export function handleSummary(data) {
//   return {
//     "./reports/report.html": htmlReport(data),
//   };
// }