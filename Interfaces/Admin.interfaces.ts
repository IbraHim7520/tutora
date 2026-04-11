import { CategoryStatus, UserRole, UserStatus } from "./enums"

export interface IAdminGetCategory{
    id:string,
    title:string,
    description:string,
    status:CategoryStatus
    createdAt:string,
    updatedAt:string
}


export interface IAdminGetAllUsers {
     
    id: string,
    name: string,
    email: string,
    emailVerified: boolean,
    role: UserRole,
    isBanned: boolean,
    image: string,
    status: UserStatus,
    createdAt: string,
    updatedAt: string

}