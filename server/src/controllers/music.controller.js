const mongoose = require("mongoose");
const musicModel = require("../models/music.model");
const albumModel = require("../models/album.model");
const { uploadFile } = require("../services/storage.service");

async function createMusic(req, res) {
    try {
        const { title } = req.body;
        const file = req.file;

        if (!title || !file) {
            return res.status(400).json({ message: "Title and music file are required" });
        }

        const result = await uploadFile(file.buffer.toString("base64"));

        const music = await musicModel.create({
            uri: result.url,
            title,
            artist: req.user.id,
        });

        return res.status(201).json({
            message: "Music created successfully",
            music: {
                id: music._id,
                uri: music.uri,
                title: music.title,
                artist: music.artist,
            },
        });
    } catch (err) {
        console.error("createMusic error:", err);
        return res.status(500).json({ message: "Failed to create music" });
    }
}

async function createAlbum(req, res) {
    try {
        const { title, musics } = req.body;

        if (!title || !Array.isArray(musics)) {
            return res.status(400).json({ message: "Title and musics array are required" });
        }

        const album = await albumModel.create({
            title,
            artist: req.user.id,
            musics,
        });

        return res.status(201).json({
            message: "Album created successfully",
            album: {
                id: album._id,
                title: album.title,
                artist: album.artist,
                musics: album.musics,
            },
        });
    } catch (err) {
        console.error("createAlbum error:", err);
        return res.status(500).json({ message: "Failed to create album" });
    }
}

async function getAllMusics(req, res) {
    const musics = await musicModel.find().populate("artist", "username");
    return res.status(200).json({ message: "Musics fetched successfully", musics });
}

async function getAllAlbums(req, res) {
    const albums = await albumModel.find().select("title artist").populate("artist", "username");
    return res.status(200).json({ message: "Albums fetched successfully", albums });
}

async function getAlbumById(req, res) {
    const { albumId } = req.params;
    if (!mongoose.isValidObjectId(albumId)) {
        return res.status(400).json({ message: "Invalid album id" });
    }
    const album = await albumModel
        .findById(albumId)
        .populate("artist", "username")
        .populate({ path: "musics", populate: { path: "artist", select: "username" } });

    if (!album) return res.status(404).json({ message: "Album not found" });
    return res.status(200).json({ message: "Album fetched successfully", album });
}

async function searchMusics(req, res) {
    const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
    if (!q) return res.status(200).json({ message: "Musics fetched successfully", musics: [] });

    const safe = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const musics = await musicModel
        .find({ title: { $regex: safe, $options: "i" } })
        .populate("artist", "username");

    return res.status(200).json({ message: "Musics fetched successfully", musics });
}

module.exports = { createMusic, createAlbum, getAllMusics, getAllAlbums, getAlbumById, searchMusics };

