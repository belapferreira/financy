import bcrypt from 'bcryptjs';

export const hashPassword = async (plainPassword: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);
  const password = bcrypt.hash(plainPassword, salt);

  return password;
};
