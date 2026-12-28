import { Client, Account } from 'appwrite';
import { cleanEnv } from '@/lib/utils';

const APPWRITE_ENDPOINT = cleanEnv(import.meta.env.VITE_APPWRITE_ENDPOINT);
const APPWRITE_PROJECT_ID = cleanEnv(import.meta.env.VITE_APPWRITE_PROJECT_ID);

export const client = new Client()
    .setEndpoint(APPWRITE_ENDPOINT)
    .setProject(APPWRITE_PROJECT_ID);

export const account = new Account(client);
