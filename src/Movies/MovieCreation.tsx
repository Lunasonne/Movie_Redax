import { useState, type FormEvent, type JSX } from "react";
import { useDispatch } from "react-redux";

export default function MovieCreation(): JSX.Element {
    const [title, setTitle] = useState<string>("");
    const [genre, setGenre] = useState<string>("");
    const [country, setCountry] = useState<string>("");
    const [releaseDate, setReleaseDate] = useState<string>("");
    const [error, setError] = useState<string>("");

    function validateInputs(): boolean {
        if (title.trim() === "") {
            setError("Необходимо ввести название фильма");
            return false;
        }
        if (genre.trim() === "") {
            setError("Необходимо ввести вид жанра");
            return false;
        }
        if (country.trim() === "") {
            setError("Введите наименование страны");
            return false;
        }
        if (!/^\d{4}$/.test(releaseDate.trim())) {
            setError("Введите год создания фильма- 4 цифры");
            return false;
        }
        return true;
    }
    function clearInputsAndError(): void {
        setTitle("");
        setGenre("");
        setCountry("");
        setReleaseDate("");
        setError("");
    }
    const dispatch = useDispatch();
    function handleSubmit(e: FormEvent<HTMLFormElement>): void {
        e.preventDefault();
        if (validateInputs()) {
            dispatch({
                type: "movies/add",
                payload: { title, genre, country, releaseDate }
            });
            clearInputsAndError();
        }
    }
    return (
        <>
            <div className="flex flex-col items-center mt-30">
                <div className="fixed top-2 left-1/2 transform -translate-x-1/2 w-full max-w-7xl z-50 p-10 px-2 bg-linear-to-r from-gray-300 via-sky-300 via-50% to-gray-400 to-90% 
                    rounded-xl shadow-md">
                    <h1 className="text-red-900 text-x1 font-semibold text-center"> The Film creation form </h1>
                    <div className="h-6 mt-2 text-center">
                        {error && (<div style={{ color: "red" }} className="text-red-600">{error}</div>)}
                    </div>
                    <form onSubmit={handleSubmit} className="w-full flex gap-2 mt-4 px-6">

                        <input
                            type="text"
                            placeholder="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)} className="flex-2 border border-gray-600 rounded px-4"
                        />
                        <select
                            name="genre"
                            value={genre}
                            onChange={(e) => setGenre(e.target.value)} className="flex-1 border border-gray-600 rounded px-4"
                        >
                            <option value="" disabled>genre</option>
                            <option value="thriller">thriller</option>
                            <option value="fantasi">fantasi</option>
                            <option value="comedi">comedi</option>
                            <option value="documentary">documentary</option>
                            <option value="adventure">adventure</option>
                            <option value="romance">romance</option>
                            <option value="action">action</option>
                            <option value="drama">drama</option>
                            <option value="horror">thriller</option>
                            <option value="musical">musical</option>
                        </select>
                        <input
                            type="text"
                            placeholder="country"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)} className="flex-1 border border-gray-600 rounded px-4" />
                        <input
                            type="text"
                            placeholder="releaseDate"
                            value={releaseDate}
                            onChange={(e) => setReleaseDate(e.target.value)} className="w-24 border border-gray-600 rounded px-4 text-center"
                        />
                        <button type="submit" className="flex-1 rounded hover:bg-gray-300 transition">create a movie</button>
                    </form>
                </div>
                <div className="h-[60px]" />     </div>
        </>
    );
}

