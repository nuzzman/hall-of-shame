import UploadForm from "../components/UploadForm";
import Feed from "../components/Feed";

export default function Home() {
    return (
        <main className="p-6">
            <h1 className="text-3xl font-bold">Hall of Shame 🪙</h1>
            <UploadForm />
            <Feed />
        </main>
    );
}
