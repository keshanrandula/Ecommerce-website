export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validateRequired = (val) => {
  return val !== undefined && val !== null && String(val).trim().length > 0;
};

export const validatePositiveNumber = (val) => {
  const num = Number(val);
  return !isNaN(num) && num > 0;
};
