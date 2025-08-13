const { randomUUID } = require('crypto');

const sessions = {};
const userToSids = {};

function addSession(username) {
  const sid = randomUUID();
  
  sessions[sid] = {
    username,
  };
  
  if (!userToSids[username]) {
    userToSids[username] = [];
  }
  userToSids[username].push(sid);
  
  return sid;
}

function getSessionUser(sid) {
  const session = sessions[sid];
  return session ? session.username : null;
}

function deleteSession(sid) {
  const session = sessions[sid];
  if (session) {
    const username = session.username;
    
    delete sessions[sid];
    
    if (userToSids[username]) {
      userToSids[username] = userToSids[username].filter(s => s !== sid);
      
      if (userToSids[username].length === 0) {
        delete userToSids[username];
      }
    }
  } else {
    delete sessions[sid];
  }
}

function getAllUsernames() {
  const activeUsernames = Object.keys(userToSids).filter(username => {
    const sids = userToSids[username];
    return sids && sids.length > 0 && sids.some(sid => sessions[sid]);
  });
  
  return activeUsernames;
}

module.exports = {
  addSession,
  getSessionUser,
  deleteSession,
  getAllUsernames,
};