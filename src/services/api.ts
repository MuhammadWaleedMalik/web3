import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

const apiClient = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor for handling tokens
apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const api = {
    // Auth
    register: async (data: any) => {
        try {
            const response = await apiClient.post('/auth/register', data);
            return response.data;
        } catch (error: any) {
            return { success: false, error: error.response?.data?.error || 'Registration failed' };
        }
    },

    login: async (data: any) => {
        try {
            const response = await apiClient.post('/auth/login', data);
            return response.data;
        } catch (error: any) {
            return { success: false, error: error.response?.data?.error || 'Login failed' };
        }
    },

    logout: async () => {
        try {
            const response = await apiClient.get('/auth/logout');
            return response.data;
        } catch (error: any) {
            return { success: false, error: error.response?.data?.error || 'Logout failed' };
        }
    },

    getMe: async () => {
        try {
            const response = await apiClient.get('/auth/me');
            return response.data;
        } catch (error: any) {
            return { success: false, error: error.response?.data?.error || 'Failed to fetch user' };
        }
    },

    // Jobs
    getJobs: async () => {
        try {
            const response = await apiClient.get('/jobs');
            return response.data;
        } catch (error: any) {
            return { success: false, error: error.response?.data?.error || 'Failed to fetch jobs' };
        }
    },

    createJob: async (data: any) => {
        try {
            const response = await apiClient.post('/jobs', data);
            return response.data;
        } catch (error: any) {
            return { success: false, error: error.response?.data?.error || 'Failed to create job' };
        }
    },

    updateJob: async (id: string, data: any) => {
        try {
            const response = await apiClient.put(`/jobs/${id}`, data);
            return response.data;
        } catch (error: any) {
            return { success: false, error: error.response?.data?.error || 'Failed to update job' };
        }
    },

    deleteJob: async (id: string) => {
        try {
            const response = await apiClient.delete(`/jobs/${id}`);
            return response.data;
        } catch (error: any) {
            return { success: false, error: error.response?.data?.error || 'Failed to delete job' };
        }
    },

    // Users (Admin Only)
    getUsers: async () => {
        try {
            const response = await apiClient.get('/users');
            return response.data;
        } catch (error: any) {
            return { success: false, error: error.response?.data?.error || 'Failed to fetch users' };
        }
    },

    request: async (url: string, method: string, body?: any) => {
        try {
            const response = await apiClient({
                url,
                method,
                data: body,
            });
            return response.data;
        } catch (error: any) {
            return { success: false, error: error.response?.data?.error || 'Request failed' };
        }
    }
};
