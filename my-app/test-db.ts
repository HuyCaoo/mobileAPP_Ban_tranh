import "dotenv/config"; // để đọc .env.local
import mysql from "mysql2/promise";

async function main() {
  try {
    // Lấy connection từ MYSQL_URL trong .env.local
    const pool = mysql.createPool(process.env.MYSQL_URL!);

    // Thử lấy danh sách bảng
    const [rows] = await pool.query("SHOW TABLES");
    console.log("✅ Kết nối thành công! Danh sách bảng:");
    console.log(rows);
  } catch (err: any) {
    console.error("❌ Kết nối thất bại:", err.message);
  }
}

main();
