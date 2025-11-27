import { useEffect, useState } from "react";
const LOCAL_KEY = "myData";

function App() {
    const [items, setItems] = useState([]);
    const [name, setName] = useState("");
    const [score, setScore] = useState("");

    useEffect(() => {
        const stored = localStorage.getItem(LOCAL_KEY);
        if (stored) {
            setItems(JSON.parse(stored));
        } else {
            fetch("/data.json")
                .then((res) => res.json())
                .then((data) => {
                    setItems(data);
                    localStorage.setItem(LOCAL_KEY, JSON.stringify(data));
                });
        }
    }, []);

    // helper to update both state and localStorage
    const updateItems = (newItems) => {
        setItems(newItems);
        localStorage.setItem(LOCAL_KEY, JSON.stringify(newItems));
    };

    const handleAdd = (e) => {
        e.preventDefault();
        if (!name || !score) return;

        const newItem = {
            id: Date.now(),
            name,
            score: Number(score),
        };

        updateItems([...items, newItem]);
        setName("");
        setScore("");
    };

    return (
        <div>
            <h1>Scores (local only)</h1>

            <form onSubmit={handleAdd}>
                <input
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Score"
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                />
                <button type="submit">Add</button>
            </form>

            <ul>
                {items.map((item) => (
                    <li key={item.id}>
                        {item.name}: {item.score}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;
