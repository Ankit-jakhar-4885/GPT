import mongoose from "mongoose";
const Schema = mongoose.Schema;

import passportLocalMongooseModule from "passport-local-mongoose";

const passportLocalMongoose = passportLocalMongooseModule.default;

const userSchema = new Schema({
    email: {
        type: String,
        required: true
    }
});

userSchema.plugin(passportLocalMongoose);

export default mongoose.model("User", userSchema);
