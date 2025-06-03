import { IUser, USERAPI } from "src/types/official/user";
import awsAxios from "src/utils/aws-axios";

export async function getUserDetails(userId: string): Promise<IUser> {
  try {
    const { data } = await awsAxios.get(`${USERAPI}/${encodeURIComponent(userId)}`);
    return data;
  } catch (error) {
    console.error('Error fetching user details', error);
    throw error;
  }
}