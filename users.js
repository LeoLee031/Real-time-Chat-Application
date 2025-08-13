const users = {};

function isValidUsername(username) {
  if (!username) {
    return false;
  }

  const trimmed = username.trim();
  if (!trimmed) {
    return false;
  }

  const validPattern = /^[A-Za-z0-9_]+$/;
  return validPattern.test(trimmed);
}

function isPermittedUsername(username) {
  return username !== 'dog';
}

function getUserData(username) {
  return users[username];
}

function addUserData(username, userData) {
  users[username] = userData;
}

function getAllUsernames() {
  return Object.keys(users);
}

module.exports = {
  isValidUsername,
  isPermittedUsername,
  getUserData,
  addUserData,
  getAllUsernames,
};