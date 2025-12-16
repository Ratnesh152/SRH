// Run: node create-users.js

const createUsers = async () => {
  const users = [
    { username: 'admin1', email: 'admin@college.com', password: 'pass123', role: 'admin' },

  ];

  for (const user of users) {
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
      });
      const data = await response.json();
      console.log(`${user.role}: ${data.message}`);
    } catch (error) {
      console.log(`${user.role}: Error - ${error.message}`);
    }
  }
};

createUsers();
