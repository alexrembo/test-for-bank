import type { ResponseData } from './App.types';

export const responseData: ResponseData[] = [
    {
        id: '0',
        name: 'Олександр',
        role: 'React Developer',
        city: 'Чернігів',
        email: 'puskov@gmail.com',
    },
    {
        id: '1',
        name: 'Юрій',
        role: 'Team Lead',
        city: 'Дніпро',
        email: 'yura@gmail.com',
    },
    {
        id: '2',
        name: 'Тарас',
        role: 'Головний бухгалтер',
        city: 'Київ',
        email: 'taras@gmail.com',
    },
    {
        id: '3',
        name: 'Максим',
        role: 'React Developer',
        city: 'Чернігів',
        email: 'maks@gmail.com',
    },
];

export const columnTitlesMap: Record<string, string> = {
    name: "Ім'я",
    role: 'Посада',
    city: 'Місто',
    email: 'Email',
};