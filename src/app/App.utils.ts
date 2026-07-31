import { responseData } from './App.constants';
import type { ResponseData } from './App.types';

export const fetchPrivateTeamData = (): Promise<{ data: ResponseData[], success: boolean }> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ success: true, data: responseData });
        }, 2000);
    });
};