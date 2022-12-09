import { NODE_ENV } from '../../config/env.config';

export const isDevelopment = () => {
    if (NODE_ENV === 'development') {
        return true;
    }
    else {
        return false;
    }
}
