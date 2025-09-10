const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

// Test function
async function testConnection() {
  try {
    console.log('Testing connection to backend server...');
    const response = await axios.get(API_URL);
    console.log('Connection successful!');
    console.log('Response:', response.data);
    return true;
  } catch (error) {
    console.error('Connection failed!');
    
    if (error.code === 'ECONNREFUSED') {
      console.error('Server is not running at', API_URL);
      console.error('Please make sure the backend server is started.');
    } else if (error.response) {
      console.error('Server responded with status:', error.response.status);
      console.error('Response data:', error.response.data);
    } else if (error.request) {
      console.error('No response received from server');
      console.error('Make sure the backend server is running on port 5000');
    } else {
      console.error('Error:', error.message);
    }
    
    return false;
  }
}

// Run the test
testConnection(); 