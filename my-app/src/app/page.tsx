export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function Home() {
  const baseURL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const res = await fetch(`${baseURL}/api/devices`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Fetch failed: ${res.status} ${res.statusText}`);
  }

  const data: Record<string, Record<string, unknown>[]> = await res.json();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Danh sách các bảng dữ liệu</h2>

      {Object.entries(data).map(([tableName, rows]) => {
        if (!rows || rows.length === 0) {
          return (
            <div key={tableName} style={{ marginBottom: "40px" }}>
              <h3>{tableName}</h3>
              <p>Không có dữ liệu</p>
            </div>
          );
        }

        const columns = Object.keys(rows[0]);

        return (
          <div key={tableName} style={{ marginBottom: "40px" }}>
            <h3>{tableName}</h3>
            <table
              style={{
                borderCollapse: "collapse",
                width: "100%",
                marginBottom: "20px",
              }}
            >
              <thead>
                <tr style={{ backgroundColor: "#f2f2f2" }}>
                  {columns.map((col) => (
                    <th
                      key={col}
                      style={{
                        border: "1px solid #ddd",
                        padding: "8px",
                        fontWeight: "bold",
                      }}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {columns.map((col) => (
                      <td
                        key={col}
                        style={{ border: "1px solid #ddd", padding: "8px" }}
                      >
                        {String(row[col] ?? "")}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}