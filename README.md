# Notion IG Grid (read-only, Vercel-ready)

## What you get
- `/api/posts` fetches images from your Notion database (server-side, secure).
- `/public/feed.html` is a static IG-style grid (3 cols, 4:5, 1px gap) that calls `/api/posts` and shows at least 9 placeholders.

## Notion database schema
Create a database with properties:
- **Image**: Files **or** URL
- **Order**: Number (ascending)
- **Published**: Checkbox (true to show)
- *(Optional)* **Link**: URL (tile click-through)

Share the database with your Notion Integration (Connections → invite the integration).

## Vercel setup
1. New Project → Import this repo/zip
2. Set Environment Variables:
   - `NOTION_TOKEN` = your integration token
   - `NOTION_DATABASE_ID` = 32-char ID (no dashes)
3. Deploy
4. Open `/feed.html` (e.g., `https://<project>.vercel.app/feed.html`)
5. In Notion, insert `/embed` with that URL

## Dev
- `npm run dev` → http://localhost:3000/feed.html
