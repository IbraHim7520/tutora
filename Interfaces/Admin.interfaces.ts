import { CategoryStatus, RequestStatus, SessionStatus, UserRole, UserStatus } from "./enums"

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


export interface IAdminGetTutorsData {
    id: string,
    userId: string,
    designation: string,
    status: RequestStatus,
    degree: string,
    isBanned: boolean,
    experience: string,
    contact: string,
    address: string,
    createdAt: string,
    updatedAt: string,
    user: {
        id:string,
        name:string,
        email:string,
        status:UserStatus,
        createdAt:string,
        updatedAt:string
    }

}


export interface IAdminGetAllSessions {
    id: string,
    title: string,
    description: string,
    date: string,
    fromTime: string,
    toTime: string,
    sessionFee: number,
    status: SessionStatus,
    categoryId: string,
    tutorId: string,
    createdAt: string,
    updatedAt: string,
    tutor: {
        user:{
            name:string,
            email:string,
            image:string
        }
    }

}