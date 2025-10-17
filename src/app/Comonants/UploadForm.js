"use client";
import { useState } from "react";
import { db, storage } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function UploadForm() {
    const [file, setFile] = useState(null);
    const [name, setName] = useState("");
    const [desc, setDesc] = useState("");
    const [loading, setLoading] = useState(false);

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file) return;

        setLoading(true);

        const storageRef = ref(storage, `uploads/${Date.now()}-${file.name}`);
        await uploadBytes(storageRef, file);
        const url = await getDownloadURL(storageRef);

        await addDoc(collection(db, "shame"), {
            name,
            desc,
            image: url,
            likes: 0,
            created: serverTimestamp(),
        });

        setFile(null);
        setName("");
        setDesc("");
        setLoading(false);
    };

    return (
        <form onSubmit={handleUpload} className="p-4 border rounded">
            <input type="file" onChange={(e) => setFile(e.target.files[0])} required />
            <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <textarea placeholder="Description" value={desc} onChange={(e) => setDesc(e.target.value)} required />
            <button type="submit" disabled={loading}>
                {loading ? "Uploading..." : "Upload"}
            </button>
        </form>
    );
}
