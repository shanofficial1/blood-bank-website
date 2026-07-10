import axios from "axios";

export interface DonorData {
  _id?: string;
  name: string;
  phone: string;
  bloodGroup: string;
  state: string;
  district: string;
  city: string;
  createdAt?: string;
}

const API_BASE_URL = "/api/donors";

export const donorService = {
  // Register a donor
  registerDonor: async (data: DonorData): Promise<DonorData> => {
    const response = await axios.post<DonorData>(API_BASE_URL, data);
    return response.data;
  },

  // Search donors
  searchDonors: async (filters: {
    bloodGroup: string;
    state: string;
    district: string;
    city?: string;
  }): Promise<DonorData[]> => {
    const params = new URLSearchParams();
    params.append("bloodGroup", filters.bloodGroup);
    params.append("state", filters.state);
    params.append("district", filters.district);
    if (filters.city) {
      params.append("city", filters.city);
    }

    const response = await axios.get<DonorData[]>(`${API_BASE_URL}?${params.toString()}`);
    return response.data;
  },

  // Get donor by ID
  getDonorById: async (id: string): Promise<DonorData> => {
    const response = await axios.get<DonorData>(`${API_BASE_URL}/${id}`);
    return response.data;
  },
};
