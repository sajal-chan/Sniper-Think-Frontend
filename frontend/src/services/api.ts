import axios, { AxiosResponse } from 'axios';
import { InterestFormData, InterestResponse } from '../types';

const BASE_URL: string = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:5000';

export const registerInterest = async (data: InterestFormData): Promise<InterestResponse> => {
  const response: AxiosResponse<InterestResponse> = await axios.post(
    `${BASE_URL}/api/interest`,
    data
  );
  return response.data;
};
