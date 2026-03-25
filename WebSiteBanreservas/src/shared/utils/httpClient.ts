import axios from 'axios';
import { getBaseApiUrl } from '.';

const httpClient = axios.create({
  baseURL: `${getBaseApiUrl()}`,
  headers: { 'Content-Type': 'application/json' },
});

export default httpClient;
