export default function SearchBar({ onSearch }) {
    return (
        <input
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search..."
        />
    );
}