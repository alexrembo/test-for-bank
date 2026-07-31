export interface BaseRow {
    id: string;
    [key: string]: any;
}

export interface ResponseData {
    id: string;
    name: string;
    role: string;
    city: string;
    email: string;
}