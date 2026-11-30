const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const schema = new Schema(
  {
    title: { type: String, required: true },
    text: { type: String, required: true },
    imageUrl: {
      type: String,
      required: false,
      validate: {
        validator: function (v) {
          // allow empty/null values
          if (!v) return true;
          // check that the value is a valid URL
          try {
            new URL(v);
            return true;
          } catch {
            return false;
          }
        },
        message: (props) => `${props.value} is not a valid URL`,
      },
    },
    tags: { type: [String], required: false },
    wordCount: { type: Number },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Blog", schema);
