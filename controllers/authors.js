const mongodb = require('../data/database');
const ObjectId = require('mongodb').ObjectId;

// GET ALL AUTHORS
const getAllAuthors = async (req, res) => {
    //#swagger.tags=['authors']
    try {
        const result = await mongodb.getDatabase()
            .db()
            .collection('authors')
            .find()
            .toArray();

        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET AUTHOR BY ID
const getAuthorById = async (req, res) => {
    //#swagger.tags=['authors']
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid Author ID" });
        }

        const authorId = new ObjectId(req.params.id);

        const result = await mongodb.getDatabase()
            .db()
            .collection('authors')
            .find({ _id: authorId })
            .toArray();

        if (!result.length) {
            return res.status(404).json({ message: "Author not found" });
        }

        res.status(200).json(result[0]);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// CREATE AUTHOR
const createAuthor = async (req, res) => {
    //#swagger.tags=['authors']
    try {
        const { name, biography, nationality } = req.body;

        if (!name) {
            return res.status(400).json({ message: "Name is required" });
        }

        const author = {
            name,
            biography,
            nationality
        };

        const response = await mongodb.getDatabase()
            .db()
            .collection('authors')
            .insertOne(author);

        if (response.acknowledged) {
            res.status(201).json({ id: response.insertedId });
        } else {
            res.status(500).json({ message: "Failed to create author" });
        }

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// UPDATE AUTHOR
const updateAuthor = async (req, res) => {
    //#swagger.tags=['authors']
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid Author ID" });
        }

        const authorId = new ObjectId(req.params.id);

        const { name, biography, nationality } = req.body;

        if (!name) {
            return res.status(400).json({ message: "Name is required" });
        }

        const author = {
            name,
            biography,
            nationality
        };

        const response = await mongodb.getDatabase()
            .db()
            .collection('authors')
            .replaceOne({ _id: authorId }, author);

        if (response.modifiedCount > 0) {
            res.status(204).send();
        } else {
            res.status(404).json({ message: "Author not found" });
        }

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// DELETE AUTHOR
const deleteAuthor = async (req, res) => {
    //#swagger.tags=['authors']
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid Author ID" });
        }

        const authorId = new ObjectId(req.params.id);

        const response = await mongodb.getDatabase()
            .db()
            .collection('authors')
            .deleteOne({ _id: authorId });

        if (response.deletedCount > 0) {
            res.status(204).send();
        } else {
            res.status(404).json({ message: "Author not found" });
        }

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = {
    getAllAuthors,
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor
};