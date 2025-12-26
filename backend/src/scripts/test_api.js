// Native fetch is used

const BASE_URL = 'http://localhost:5000';

async function testAPI() {
    console.log("--- START API TEST ---");

    // 1. Test Routes Endpoint
    try {
        console.log("Testing GET /routes...");
        const res = await fetch(`${BASE_URL}/routes`);
        if (res.ok) {
            const data = await res.json();
            console.log("GET /routes SUCCESS:", JSON.stringify(data, null, 2));
        } else {
            console.error("GET /routes FAILED:", res.status, res.statusText);
            const text = await res.text();
            console.error("Response:", text);
        }
    } catch (err) {
        console.error("GET /routes ERROR:", err.message);
    }

    // 2. Test Registration (Random user to avoid conflict)
    const randomUser = `testuser_${Date.now()}`;
    const email = `${randomUser}@example.com`;
    const password = "password123";

    try {
        console.log(`Testing POST /auth/register with ${email}...`);
        const res = await fetch(`${BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: randomUser, email, password })
        });

        if (res.ok) {
            const data = await res.json();
            console.log("POST /auth/register SUCCESS:", JSON.stringify(data, null, 2));
        } else {
            console.error("POST /auth/register FAILED:", res.status, res.statusText);
            const text = await res.text();
            console.error("Response:", text);
        }
    } catch (err) {
        console.error("POST /auth/register ERROR:", err.message);
    }

    // 3. Test Login
    try {
        console.log(`Testing POST /auth/login with ${email}...`);
        const res = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        if (res.ok) {
            const data = await res.json();
            console.log("POST /auth/login SUCCESS:", data.token ? "Token received" : "No token");
        } else {
            console.error("POST /auth/login FAILED:", res.status, res.statusText);
            const text = await res.text();
            console.error("Response:", text);
        }
    } catch (err) {
        console.error("POST /auth/login ERROR:", err.message);
    }

    console.log("--- END API TEST ---");
}

testAPI();
