import { useState, type FormEvent, type JSX } from "react";
import EditNoteIcon from "@mui/icons-material/EditNote";
import { useDispatch } from "react-redux";
import type Movie from "../types/Movie";

export default function MovieEdit(props: { movie: Movie }): JSX.Element {
    const { movie } = props;

    const [toggle, setToggle] = useState<boolean>(false);

    const handleToggle = (): void => {
        setToggle(!toggle);
    };
    const [title, setTitle] = useState<string>(movie.title);
    const [error, setError] = useState<string>("");

    function validateInputs(): boolean {
        if (title.trim() === "") {
            setError("Необходимо ввести название");
            return false;
        }
        return true;
    }
    function resetInputsAndError(): void {
        setTitle(movie.title);
        setError("");
    }
    const dispatch = useDispatch();

    function handleSubmit(e: FormEvent<HTMLFormElement>): void {
        e.preventDefault();
        if (validateInputs()) {
            dispatch({
                type: "movies/editTitle",
                payload: { id: movie.id, newTitle: title, },
            });
            resetInputsAndError();
            setToggle(false);
        }
    }
    return (
        <div>
            <EditNoteIcon onClick={handleToggle} style={{ cursor: "pointer" }} />
            {toggle && (
                <form onSubmit={handleSubmit}>
                    {error && <div style={{ color: "red" }}>{error}</div>}
                    <input
                        type="text"
                        placeholder=" new title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <button type="submit" >save</button>
                </form>
            )}
        </div>
    );
}