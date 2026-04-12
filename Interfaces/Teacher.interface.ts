import { CategoryStatus } from "./enums";

export interface ITeacherActiveCategory {
    id: string;
    title: string;
    status: CategoryStatus
    description: string;
    createdAt: string;
    updatedAt: string;
}