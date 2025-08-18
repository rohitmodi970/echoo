import { error } from "console";
import { query,mutation } from "./_generated/server.js";

export const getMany = query({
    args: {},
    handler: async (ctx) => {
        const users = await ctx.db.query("users").collect();//it will fetch all users from the database
        return users;
    }
})
//it will add a new user to the database
export const add = mutation({
    args:{},
    handler:async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();


       if(identity === null){
        throw new Error("Unauthorized");
       }

       const orgId  = identity.orgId as string;

         if(!orgId) {
            throw new Error("Organization not found || missing organization");
         }
         throw new Error("tracking test");

        const userId = await ctx.db.insert("users",{
            name:"New User",
        });
        return userId;
    },
});