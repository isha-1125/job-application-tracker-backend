const { Schema, model } = require("mongoose");


const JobSchema = new Schema({
user: { type: Schema.Types.ObjectId, ref: "User" },
company: { type: String, required: true },
role: { type: String, required: true },
status: {
type: String,
enum: ["Applied", "Interview", "Offer", "Rejected"],
default: "Applied",
},
appliedDate: { type: Date, default: Date.now },
interviewDate: Date,
notes: String,
});


module.exports = model("Job", JobSchema);