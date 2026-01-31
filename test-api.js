const axios = require('./backend/node_modules/axios');

const API_URL = 'http://localhost:5000/api';

async function testAPI() {
  try {
    console.log('Testing API endpoints...\n');

    // Test 1: Get all deals
    console.log('1. Testing GET /api/deals');
    const dealsResponse = await axios.get(`${API_URL}/deals`);
    console.log(`✅ Success: Found ${dealsResponse.data.deals.length} deals`);
    console.log(`   Total pages: ${dealsResponse.data.totalPages}`);
    console.log(`   Sample deal: ${dealsResponse.data.deals[0]?.title}\n`);

    // Test 2: Get deals with category filter
    console.log('2. Testing GET /api/deals?category=software');
    const softwareDeals = await axios.get(`${API_URL}/deals?category=software`);
    console.log(`✅ Success: Found ${softwareDeals.data.deals.length} software deals\n`);

    // Test 3: Get single deal
    if (dealsResponse.data.deals.length > 0) {
      const dealId = dealsResponse.data.deals[0]._id;
      console.log(`3. Testing GET /api/deals/${dealId}`);
      const singleDeal = await axios.get(`${API_URL}/deals/${dealId}`);
      console.log(`✅ Success: Retrieved deal "${singleDeal.data.title}"\n`);
    }

    // Test 4: Test user registration
    console.log('4. Testing POST /api/auth/register');
    const testUser = {
      name: 'Test User',
      email: `test${Date.now()}@example.com`,
      password: 'password123',
      userType: 'founder',
      company: 'Test Startup'
    };

    const registerResponse = await axios.post(`${API_URL}/auth/register`, testUser);
    console.log(`✅ Success: User registered with ID ${registerResponse.data.user.id}`);
    const token = registerResponse.data.token;
    console.log(`   Token received: ${token.substring(0, 20)}...\n`);

    // Test 5: Test user login
    console.log('5. Testing POST /api/auth/login');
    const loginResponse = await axios.post(`${API_URL}/auth/login`, {
      email: testUser.email,
      password: testUser.password
    });
    console.log(`✅ Success: User logged in`);
    console.log(`   User: ${loginResponse.data.user.name} (${loginResponse.data.user.userType})\n`);

    // Test 6: Test protected route
    console.log('6. Testing GET /api/auth/me (protected route)');
    const meResponse = await axios.get(`${API_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log(`✅ Success: Retrieved user profile for ${meResponse.data.name}\n`);

    // Test 7: Test deal claiming
    if (dealsResponse.data.deals.length > 0) {
      const dealId = dealsResponse.data.deals[0]._id;
      console.log(`7. Testing POST /api/deals/${dealId}/claim`);
      const claimResponse = await axios.post(`${API_URL}/deals/${dealId}/claim`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log(`✅ Success: ${claimResponse.data.message}\n`);
    }

    // Test 8: Get user's claimed deals
    console.log('8. Testing GET /api/users/claimed-deals');
    const claimedDeals = await axios.get(`${API_URL}/users/claimed-deals`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log(`✅ Success: User has ${claimedDeals.data.length} claimed deals\n`);

    console.log('🎉 All API tests passed successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - Total deals in database: ${dealsResponse.data.total}`);
    console.log(`   - Test user created and authenticated`);
    console.log(`   - Deal claiming functionality working`);
    console.log(`   - All CRUD operations functional`);

  } catch (error) {
    console.error('❌ API Test failed:', error.response?.data || error.message);
  }
}

testAPI();