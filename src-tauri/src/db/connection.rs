use rusqlite::{Connection, Result};
use std::path::PathBuf;

pub struct Database {
    conn: Connection,
}

impl Database {
    pub fn new(db_path: PathBuf, password: &str) -> Result<Self> {
        let conn = Connection::open(db_path)?;
        
        // Enable SQLCipher encryption
        conn.execute(&format!("PRAGMA key = '{}';", password), [])?;
        
        Ok(Self { conn })
    }
    
    pub fn init_schema(&self) -> Result<()> {
        // Create hosts table
        self.conn.execute(
            "CREATE TABLE IF NOT EXISTS hosts (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                host TEXT NOT NULL,
                port INTEGER NOT NULL DEFAULT 22,
                username TEXT NOT NULL,
                auth_method TEXT NOT NULL CHECK(auth_method IN ('key', 'password', 'agent')),
                key_path TEXT,
                group_id TEXT,
                tags TEXT,
                icon TEXT,
                color TEXT,
                created_at INTEGER NOT NULL,
                updated_at INTEGER NOT NULL,
                last_synced_at INTEGER,
                FOREIGN KEY (group_id) REFERENCES groups(id) ON DELETE SET NULL
            )",
            [],
        )?;
        
        // Create groups table
        self.conn.execute(
            "CREATE TABLE IF NOT EXISTS groups (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL UNIQUE,
                description TEXT,
                parent_id TEXT,
                created_at INTEGER NOT NULL,
                updated_at INTEGER NOT NULL,
                FOREIGN KEY (parent_id) REFERENCES groups(id) ON DELETE CASCADE
            )",
            [],
        )?;
        
        // Create indexes
        self.conn.execute(
            "CREATE INDEX IF NOT EXISTS idx_hosts_group_id ON hosts(group_id)",
            [],
        )?;
        
        Ok(())
    }
}
