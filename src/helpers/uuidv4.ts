export const uuid = () => {
  const crypto = window.crypto || (window as unknown as Window & { msCrypto: Crypto }).msCrypto;

  if (!crypto) {
    throw new Error('Crypto API not available');
  }

  return `${1e7}-${1e3}-${4e3}-${8e3}-${1e11}`.replace(/[018]/g, c => {
    const randomValue = crypto.getRandomValues(new Uint8Array(1))[0] ?? 0;
    return (
      Number(c)
      ^ (randomValue & (15 >> (Number(c) / 4)))
    ).toString(16);
  });
}
