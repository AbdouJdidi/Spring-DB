import { Pool } from "pg";

const pfex_db = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export default pfex_db;