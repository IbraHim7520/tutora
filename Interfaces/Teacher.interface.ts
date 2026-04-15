import { CategoryStatus, SessionStatus } from "./enums";

export interface ITeacherActiveCategory {
    id: string;
    title: string;
    status: CategoryStatus
    description: string;
    createdAt: string;
    updatedAt: string;
}

interface Category {
    id: string;
    title: string;
}

export interface ITeacherGetSession {
    id: string;
    title: string;
    description: string;
    date: string;        // ISO string
    fromTime: string;    // ISO string
    toTime: string;      // ISO string
    sessionFee: number;
    status: SessionStatus
    tutorId: string;
    categoryId: string;
    category: Category;
    createdAt: string;   // ISO string
    updatedAt: string;   // ISO string
}