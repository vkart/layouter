export const uid = function (salt = '') {
  const r1 = Math.random();
  const r2 = Math.random();

  return salt + (r1 + r2).toString(36).slice(-10);
};
