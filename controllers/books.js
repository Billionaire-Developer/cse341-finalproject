const mongodb = require('../data/database');
const ObjectId = require('mongodb').ObjectId;

// GET ALL BOOKS
const getAllBooks = async (req, res) => {
    //#swagger.tags=['books']
    try {
        const result = await mongodb.getDatabase()
            .db()
            .collection('books')
            .find()
            .toArray();

        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET BOOK BY ID
const getBookById = async (req, res) => {
    //#swagger.tags=['books']
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid Book ID" });
        }

        const bookId = new ObjectId(req.params.id);

        const result = await mongodb.getDatabase()
            .db()
            .collection('books')
            .find({ _id: bookId })
            .toArray();

        if (!result.length) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.status(200).json(result[0]);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// CREATE BOOK
const createBook = async (req, res) => {
    //#swagger.tags=['books']
    try {
        const { title, isbn, publicationYear, authorId } = req.body;

        if (!title || !isbn || !publicationYear || !authorId) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!ObjectId.isValid(authorId)) {
            return res.status(400).json({
                message: "Invalid Author ID"
            });
        }

        const book = {
            title,
            isbn,
            publicationYear,
            authorId: new ObjectId(authorId)
        };

        const response = await mongodb.getDatabase()
            .db()
            .collection('books')
            .insertOne(book);

        if (response.acknowledged) {
            res.status(201).json({ id: response.insertedId });
        } else {
            res.status(500).json({ message: "Failed to create book" });
        }

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// UPDATE BOOK
const updateBook = async (req, res) => {
    //#swagger.tags=['books']
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid Book ID" });
        }

        const bookId = new ObjectId(req.params.id);

        const { title, isbn, publicationYear, authorId } = req.body;

        if (!title || !isbn || !publicationYear || !authorId) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!ObjectId.isValid(authorId)) {
            return res.status(400).json({
                message: "Invalid Author ID"
            });
        }

        const book = {
            title,
            isbn,
            publicationYear,
            authorId: new ObjectId(authorId)
        };

        const response = await mongodb.getDatabase()
            .db()
            .collection('books')
            .replaceOne({ _id: bookId }, book);

        if (response.modifiedCount > 0) {
            res.status(204).send();
        } else {
            res.status(404).json({ message: "Book not found" });
        }

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// DELETE BOOK
const deleteBook = async (req, res) => {
    //#swagger.tags=['books']
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid Book ID" });
        }

        const bookId = new ObjectId(req.params.id);

        const response = await mongodb.getDatabase()
            .db()
            .collection('books')
            .deleteOne({ _id: bookId });

        if (response.deletedCount > 0) {
            res.status(204).send();
        } else {
            res.status(404).json({ message: "Book not found" });
        }

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
};