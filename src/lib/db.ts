import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.join(process.cwd(), "social-hq.db");

let _db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!_db) {
    _db = new Database(DB_PATH);
    _db.pragma("journal_mode = WAL");
    _db.pragma("foreign_keys = ON");
    initTables(_db);
  }
  return _db;
}

function initTables(db: Database.Database) {
  db.exec(`
    -- Platform accounts (linked via OAuth)
    CREATE TABLE IF NOT EXISTS accounts (
      id TEXT PRIMARY KEY,
      platform TEXT NOT NULL, -- youtube, instagram, tiktok, twitter, facebook, linkedin, reddit
      handle TEXT NOT NULL,
      display_name TEXT,
      brand TEXT DEFAULT 'ENVOTRADES', -- which brand this belongs to
      followers INTEGER DEFAULT 0,
      following INTEGER DEFAULT 0,
      total_posts INTEGER DEFAULT 0,
      engagement_rate REAL DEFAULT 0,
      profile_image TEXT,
      connected INTEGER DEFAULT 0,
      -- OAuth tokens
      access_token TEXT,
      refresh_token TEXT,
      token_expires_at INTEGER,
      platform_user_id TEXT, -- platform's internal user ID
      -- Metadata
      last_synced_at TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    -- Posts (published, scheduled, drafts)
    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      account_id TEXT REFERENCES accounts(id),
      platform TEXT NOT NULL,
      content TEXT NOT NULL,
      media_urls TEXT, -- JSON array of media URLs
      status TEXT DEFAULT 'draft', -- draft, scheduled, published, failed
      scheduled_for TEXT,
      published_at TEXT,
      platform_post_id TEXT, -- ID on the platform
      -- Engagement metrics
      likes INTEGER DEFAULT 0,
      comments INTEGER DEFAULT 0,
      shares INTEGER DEFAULT 0,
      views INTEGER DEFAULT 0,
      saves INTEGER DEFAULT 0,
      -- Organization
      campaign TEXT,
      hashtags TEXT, -- JSON array
      -- Cross-post tracking
      cross_post_group TEXT, -- UUID linking posts that were cross-posted together
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    -- Campaigns
    CREATE TABLE IF NOT EXISTS campaigns (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      status TEXT DEFAULT 'active', -- active, paused, completed, planned
      start_date TEXT,
      end_date TEXT,
      platforms TEXT, -- JSON array
      color TEXT DEFAULT '#3b82f6',
      created_at TEXT DEFAULT (datetime('now'))
    );

    -- Hashtag sets
    CREATE TABLE IF NOT EXISTS hashtag_sets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      niche TEXT,
      tags TEXT NOT NULL, -- JSON array of hashtags
      color TEXT DEFAULT '#3b82f6',
      created_at TEXT DEFAULT (datetime('now'))
    );

    -- Competitor accounts
    CREATE TABLE IF NOT EXISTS competitors (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      handle TEXT NOT NULL,
      platform TEXT NOT NULL,
      display_name TEXT,
      niche TEXT,
      followers INTEGER DEFAULT 0,
      engagement_rate REAL DEFAULT 0,
      posts_per_week REAL DEFAULT 0,
      last_checked TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );

    -- Content ideas
    CREATE TABLE IF NOT EXISTS content_ideas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      hook TEXT NOT NULL,
      niche TEXT,
      platform TEXT,
      content_type TEXT, -- Short, Reel, Tweet, Post, Thread, Video
      trend_score INTEGER DEFAULT 50,
      used INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now'))
    );

    -- API keys storage (encrypted in prod)
    CREATE TABLE IF NOT EXISTS api_keys (
      platform TEXT PRIMARY KEY,
      client_id TEXT,
      client_secret TEXT,
      api_key TEXT,
      api_secret TEXT,
      bearer_token TEXT,
      extra TEXT, -- JSON for platform-specific fields
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    -- Analytics snapshots (daily)
    CREATE TABLE IF NOT EXISTS analytics_snapshots (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      account_id TEXT REFERENCES accounts(id),
      date TEXT NOT NULL,
      followers INTEGER,
      following INTEGER,
      posts_count INTEGER,
      engagement_rate REAL,
      views_total INTEGER,
      likes_total INTEGER,
      UNIQUE(account_id, date)
    );

    -- Post scheduling queue
    CREATE TABLE IF NOT EXISTS schedule_queue (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      post_id INTEGER REFERENCES posts(id),
      scheduled_for TEXT NOT NULL,
      status TEXT DEFAULT 'pending', -- pending, processing, posted, failed
      error_message TEXT,
      attempts INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);
}
