import { Schema, model, models, Document } from "mongoose";

export interface IUser extends Document {
  email: string;
  name: string;
  role: "user" | "admin";
  // Better Auth will keep its own user collections too,
  // but this is for your app-specific details if you want.
}

const UserSchema = new Schema<IUser>({
  email: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  role: { type: String, enum: ["user", "admin"], default: "user" },
});

export const User = models.User || model<IUser>("User", UserSchema);
