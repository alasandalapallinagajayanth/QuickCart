// src/inngest/client.ts
import { Inngest } from "inngest";
import connectDb from "./db";
import User from "./models/User";

export const inngest = new Inngest({ id: "quickcart-next" });

// Create user
export const syncUserCreation = inngest.createFunction(
  { id: "sync-user-from-clerk" },
  { event: "clerk/user.created" },
  async ({ event }) => {
    const { id, firstName, lastName, emailAddresses, imageUrl } = event.data;
    const userData = {
      _id: id,
      email: emailAddresses[0].emailAddress,
      name: `${firstName} ${lastName}`,
      imageUrl,
    };
    await connectDb();
    await User.create(userData);
  }
);

// Update user
export const syncUserUpdation = inngest.createFunction(
  { id: "update-user-from-clerk" },
  { event: "clerk/user.updated" },
  async ({ event }) => {
    const { id, firstName, lastName, emailAddresses, imageUrl } = event.data;
    const userData = {
      _id: id,
      email: emailAddresses[0].emailAddress,
      name: `${firstName} ${lastName}`,
      imageUrl,
    };
    await connectDb();
    await User.findByIdAndUpdate(id, userData, { new: true });
  }
);

// Delete user
export const syncUserDeletion = inngest.createFunction(
  { id: "delete-user-from-clerk" },
  { event: "clerk/user.deleted" },
  async ({ event }) => {
    const { id } = event.data;
    await connectDb();
    await User.findByIdAndDelete(id);
  }
);
