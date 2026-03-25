// Pick

interface user {
    name : string,
    email: string,
    password: string,
}


type userLoginDataType = Pick<user, 'email' | 'password'>         

const PeakData:userLoginDataType = {
    email:"d@gmail.com",
    password:"d"
}
console.log(PeakData)

// Omit

type userEmail =  Omit<user , 'name' | 'password'>

// Partial

type partialUser = Partial<user>

// Readonly

interface env {
    api: string
    readonly password: string
}

const envData:Readonly<env> = {               // envData.password="kjbg"  -> it give's error
    api: "api.backend.xyz.com",
    password:"xyz"
}


// Record

interface userData {
    name:string,
    age:number
}

const data:Record<string,userData> = {
    "a@gmail.com":{
        name:"aju",
        age:12,
    },
    "b@gmail.com":{
        name:"bju",
        age:32,
    }
}


// Map

const mapDAta = new Map<string,number>()
mapDAta.set("age",10);
mapDAta.set("id",4);
console.log("map.get ",mapDAta.get("id"));


// Exclude

type userTypes = string  | number | boolean

type usernameType = Exclude<userTypes,number>;

let val:usernameType = "string" 

console.log(val);

// Type inference Zod

import {z} from "zod"

const blog = z.object({
    id: z.number(),
    title: z.string()
})

export type blogType = z.infer<typeof blog>    // we can use types in frontend and backed 

