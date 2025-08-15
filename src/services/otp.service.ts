export async function sendOTP(_phone: string): Promise<string> {
  const code = '123456';
  return code;
}
export async function verifyOTP(_phone: string, code: string) {
  return code === '123456';
}
