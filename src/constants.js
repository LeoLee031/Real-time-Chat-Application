export const SERVER = {
  AUTH_MISSING: 'auth-missing',
  AUTH_INSUFFICIENT: 'auth-insufficient',
  REQUIRED_USERNAME: 'required-username',
  INVALID_USERNAME: 'invalid-username',
  REQUIRED_MESSAGE: 'required-message',
};

export const CLIENT = {
  NETWORK_ERROR: 'networkError',
  NO_SESSION: 'noSession',
};

export const MESSAGES = {
  [CLIENT.NETWORK_ERROR]: 'Network error. Please check your connection and try again.',
  [CLIENT.NO_SESSION]: 'You are not logged in. Please log in to continue.',
  [SERVER.AUTH_MISSING]: 'Authentication missing. Please log in.',
  [SERVER.AUTH_INSUFFICIENT]: 'That username is not allowed. Please try a different one.',
  [SERVER.REQUIRED_USERNAME]: 'Please enter a valid username.',
  [SERVER.INVALID_USERNAME]: 'Username can only include letters, numbers, and underscores.',
  [SERVER.REQUIRED_MESSAGE]: 'Cannot send an empty message.',
  default: 'Something went wrong. Please try again later.',
};

export const POLL_TIMING_MSECS = 5000;