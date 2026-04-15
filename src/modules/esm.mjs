// Переписано с CommonJS на ESM

export const getFullName = (firstName, lastName) => `${firstName} ${lastName}`;

export const redirectToHome = (res) => {
  res.writeHead(301, { Location: '/' });
  res.end();
};
