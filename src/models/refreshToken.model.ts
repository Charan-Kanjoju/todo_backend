import mongoose, { Document, Schema } from "mongoose";

export interface IRefreshToken extends Document {
  token: string;
  user: mongoose.Types.ObjectId;
  expiresAt: Date;
}

const refreshTokenSchema = new Schema<IRefreshToken>(
  {
    token: {
      type: String,
      required: true,
      index: true
    },

    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    expiresAt: {
      type: Date,
      required: true,
      expires: 0 // TTL index for auto-delete
    }
  },
  { timestamps: true }
);

export default mongoose.model<IRefreshToken>(
  "RefreshToken",
  refreshTokenSchema,
  "refreshTokens" // exact collection name
);