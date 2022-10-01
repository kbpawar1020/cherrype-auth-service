import { NODE_ENV } from '../../config/env.config';

export const isDevelopment = () => NODE_ENV === 'development';
