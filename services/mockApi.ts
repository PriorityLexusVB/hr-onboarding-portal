
export const getRecipientViewUrl = (documentName: string): Promise<string> => {
  console.log(`Fetching recipient view URL for: ${documentName}`);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('https://www.example.com/mock-signing-document');
    }, 500);
  });
};
