"use client";
import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, query, orderBy, onSnapshot, updateDoc, doc } from "firebase/firestore";

export default function Feed() {
    const [items, setItems] = useState([]);

    useEffect(() => {
        const q = query(collection(db, "shame"), orderBy("likes", "desc"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            setItems(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
        });
        return () => unsubscribe();
    }, []);

    const handleLike = async (id, likes) => {
        const refDoc = doc(db, "shame", id);
        await updateDoc(refDoc, { likes: likes + 1 });
    };

    return (
        <div className="grid gap-4 p-4">
            {items.map((item) => (
                <div key={item.id} className="border p-4 rounded">
                    <img src={item.image} alt={item.name} className="w-64 h-64 object-cover" />
                    <h3>{item.name}</h3>
                    <p>{item.desc}</p>
                    <button onClick={() => handleLike(item.id, item.likes)}>
                        👍 {item.likes}
                    </button>
                </div>
            ))}
        </div>
    );
}
