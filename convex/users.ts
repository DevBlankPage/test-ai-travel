// Academic project – payments removed

import {
  internalMutation,
  internalQuery,
  mutation,
  MutationCtx,
  query,
  QueryCtx,
} from "./_generated/server";

import { ConvexError, v } from "convex/values";
import { Doc } from "./_generated/dataModel";

/** Get user by Clerk use id (AKA "subject" on auth)  */
export const getUser = internalQuery({
  args: { subject: v.string() },
  async handler(ctx, args) {
    return await userQuery(ctx, args.subject);
  },
});

/** Create a new Clerk user or update existing Clerk user data. */
export const createUser = internalMutation({
  args: {
    userId: v.string(),
    email: v.string(),
    firstName: v.optional(v.string()),
    lastName: v.optional(v.string()),
  },
  async handler(ctx, { userId, email, firstName, lastName }) {
    const userRecord = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", email))
      .unique();

    if (userRecord === null) {
      // Academic project – set unlimited credits (9999) for demo purposes
      await ctx.db.insert("users", {
        userId,
        credits: 9999,
        email,
        freeCredits: 9999,
        firstName,
        lastName,
      });
    }
  },
});

// Academic project – reduceUserCreditsByOne is now a no-op (unlimited usage)
export const reduceUserCreditsByOne = mutation({
  async handler(ctx) {
    // Academic project – payments removed, no credit deduction
    console.log("Academic demo: credit deduction skipped");
  },
});

export const updateDisplayNameFromClerk = mutation({
  args: { firstName: v.string(), lastName: v.string(), userId: v.string() },
  async handler(ctx, { firstName, lastName, userId }) {
    if (!userId || !firstName)
      console.log(
        `Not able to update display name from clerk as either firstname of userid is empty`
      );
    const userRecord = await userQuery(ctx, userId);

    if (!userRecord)
      throw new ConvexError("No User found to update display name");
    console.log({ firstName, lastName });
    await ctx.db.patch(userRecord?._id, { firstName, lastName });
  },
});

export const updateDisplayName = mutation({
  args: { firstName: v.string(), lastName: v.string() },
  async handler(ctx, { firstName, lastName }) {
    if (!firstName) throw new ConvexError("First Name is mandatory!");

    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new ConvexError("Not Authrized to update display name");
    }

    const userRecord = await userQuery(ctx, identity.subject);

    if (!userRecord) {
      // Create user if not found
      await ctx.db.insert("users", {
        userId: identity.subject,
        credits: 9999,
        email: identity.email || "",
        freeCredits: 9999,
        firstName,
        lastName,
      });
      console.log("Created new user with display name:", { firstName, lastName });
    } else {
      console.log("Updating display name:", { firstName, lastName });
      await ctx.db.patch(userRecord._id, { firstName, lastName });
    }
  },
});

// Academic project – updateUserCredits kept for compatibility but not actively used
export const updateUserCredits = async (
  ctx: MutationCtx,
  email: string,
  amount: number
) => {
  // Academic project – payments removed, this function is a no-op
  console.log("Academic demo: updateUserCredits called but skipped");
};

// Helpers

export async function userQuery(ctx: QueryCtx, clerkUserId: string) {
  return await ctx.db
    .query("users")
    .withIndex("by_clerk_id", (q) => q.eq("userId", clerkUserId))
    .unique();
}

/** The current user, containing user preferences and Clerk user info. */
export const currentUser = query((ctx: QueryCtx) => getCurrentUser(ctx));

async function getCurrentUser(ctx: QueryCtx): Promise<Doc<"users"> | null> {
  const identity = await ctx.auth.getUserIdentity();
  if (identity === null) {
    return null;
  }
  return await userQuery(ctx, identity.subject);
}
