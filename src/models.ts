export type User={
    id:number,
    email:string,
    passwordHash:string,
    role:string
};

export type Note={
    id:number,
    userId:number,
    title:string,
    content:string
};