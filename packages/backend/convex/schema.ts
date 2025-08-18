import { defineSchema,defineTable } from "convex/server";
import { v } from "convex/values";

// Define the schema for the database
export default defineSchema({
    users: defineTable({
        name:v.string()
    })
})