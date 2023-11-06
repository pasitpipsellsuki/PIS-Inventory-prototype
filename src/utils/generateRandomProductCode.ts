export function generateRandomProductCodeString(length : number): string {
  const characters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-_';
  let randomString = '';

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    randomString += characters.charAt(randomIndex);
  }

  return randomString;
}
