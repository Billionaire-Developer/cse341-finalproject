const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Book title is required"],
        trim: true
    },

    isbn: {
        type: String,
        required: [true, "ISBN is required"],
        unique: true,
        match: [/^(97(8|9))?\d{9}(\d|X)$/, "Invalid ISBN format"]
    },

    publicationYear: {
        type: Number,
        required: [true, "Publication year is required"],
        min: [1450, "Year is too early"],
        max: [new Date().getFullYear(), "Year cannot be in the future"]
    },

    authorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Author",
        required: [true, "Author ID is required"]
    }
});