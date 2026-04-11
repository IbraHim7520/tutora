import { CategoryStatus } from "./enums"

export interface IAdminGetCategory{
    id:string,
    title:string,
    description:string,
    status:CategoryStatus
    createdAt:string,
    updatedAt:string
}