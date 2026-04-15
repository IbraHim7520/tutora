import { SessionStatus } from "./enums"

export interface IUserGetSessionData {

    category:
    {
        title: string,
        id: string
    }
    categoryId: string
    createdAt: string
    date: string
    description: string
    fromTime: string
    id: string
    sessionFee: number
    status: SessionStatus
    title: string
    toTime: string
    tutor: {
        user: {
            email: string
            id: string
            image: string
            name: string
        }
    }
    tutorId: string
    updatedAt: string
}


export interface ICategory {
    id: string;
    title: string;
}

export interface ITutorUser {
    id: string;
    name: string;
    email: string;
    image: string;
}

export interface ITutor {
    user: ITutorUser;
}

export interface IUserGetMyBookings {
    id: string;
    title: string;
    description: string;
    date: string;         // ISO Date String
    fromTime: string;     // ISO Date String
    toTime: string;       // ISO Date String
    sessionFee: number;
    status: SessionStatus;
    categoryId: string;
    category: ICategory;
    tutorId: string;
    tutor: ITutor;
    createdAt: string;    // ISO Date String
    updatedAt: string;    // ISO Date String
}