import Note from '../models/Notes.js'

export const createNote = async (req, res) => {

    try {

        const { title, description } = req.body;

        const note = await Note.create({
            title,
            description,
            user: req.user._id

        })

        res.status(201).send(note)




    } catch (error) {
        console.log("Failed to create note", error)
        res.status(500).send("Internal server error")

    }
}

export const getAllNotes = async (req, res) => {

    try {
        const notes = await Note.find({ user: req.user._id })
        if (notes.length === 0) return res.send("No notes found")
        res.status(200).send(notes)
    } catch (error) {
        console.log("Can't get notes", error)
        res.status(500).send("Internal server error")

    }

}

export const updateNote = async (req, res) => {

    try {
        const { title, description } = req.body;

        const updateNote = await Note.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id },
            { title, description },
            { new: true }
        )

        console.log(updateNote)
        res.status(200).send("Note updated successfully")
    } catch (error) {
        console.log("Can't update note", error)
        res.status(500).send("Internal server error")
    }

}

export const deleteNote = async (req, res) => {
    try {
        const deletedNote = await Note.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        })

        console.log("Note deleted successfully")
        return res.status(200).json("Note deleted Successfully")

    } catch (error) {
        console.log("Unable to delete Note", error)
        return res.status(500).json({ message: "Internal server error" })
    }
}
