import { Schema, model, Types } from "mongoose";

const userSchema = new Schema({
    first_name: { type: String, required: true },
    last_name:  { type: String, required: true },
    email:      { type: String, required: true, unique: true },
    age:        { type: Number, required: true },
    password:   { type: String, required: true },
    cart:       { type: Types.ObjectId, ref: "cart" },
    role:              { type: String, default: "user", enum: ["user", "admin"] },
    resetToken:        { type: String, default: null },
    resetTokenExpires: { type: Number, default: null }
});

export const userModel = model("user", userSchema);
