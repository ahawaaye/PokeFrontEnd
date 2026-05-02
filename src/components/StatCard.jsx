export default function StatCard({ title, value }) {
    return (
        <div style={{
            background: "#1e293b",
            padding: "15px",
            borderRadius: "10px",
            color: "white"
        }}>
            <h4>{title}</h4>
            <p>{value}</p>
        </div>
    );
}