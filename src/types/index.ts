export interface Service {
    id: string;
    title: string;
    description: string;
    link: string;
}

export interface Location {
    id: string;
    name: string;
    address: string;
    phone: string;
}

export interface ContactForm {
    name: string;
    email: string;
    message: string;
}