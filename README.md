# Multi-Filter Aggregation Viewer (Node.js + Notion Integration)

This project ingests an Excel file (data-mb.xlsx), stores rows in MongoDB, and exposes:
- A dynamic aggregation API that returns distinct values for all unselected fields given arbitrary filters
- A basic Next.js frontend to view a base table and run aggregations

Monorepo structure:

- MAG/
  - backend
  - frontend

## Prerequisites
- Node.js 18+
- MongoDB connection string (set MONGO_URL)

## Setup

1) Backend
- Copy MAG/backend/.env.sample to MAG/backend/.env and set MONGO_URL
- Place your Excel file at MAG/backend/data/data-mb.xlsx
- Install dependencies were installed, but if needed:
  - From MAG/backend: npm install
- Start backend:
  - npm run dev
  - Server runs on http://localhost:4000

2) Import data
- POST http://localhost:4000/import with body:
  {
    "clear": true
  }
  This reads MAG/backend/data/data-mb.xlsx and inserts rows into MongoDB. Omit clear to append.

3) Aggregation API
- GET http://localhost:4000/aggregate?categoryFilter=KUR&branchFilter=01-SE
- Supported filter keys (comma-separated allowed):
  - categoryFilter, branchFilter, supplierFilter, articleNo, fabric, concept, printType
- Returns distinct values for the remaining, unselected fields, sorted alphabetically.

4) Rows API (for frontend)
- GET http://localhost:4000/rows?limit=200
- Returns fields for the base table:
  - CategoryShortName, BranchAlias, SupplierAlias, SupplierName, ArticleNo, NetSlsQty, NetAmount, NetSlsCostValue

5) Frontend
- From MAG/frontend:
  - npm run dev
  - Open http://localhost:3000
  - Home page shows the base table
  - /aggregate allows entering filters and viewing dynamic breakdown

## Notion (optional)
- To enable, set NOTION_TOKEN and NOTION_DB_ID in backend/.env and implement a push route (placeholder).

## Notes
- Do not commit secrets. Use environment variables.
- Large imports are batched.
- Schema maps Para2Name -> printType. Both ArticleNo and "Article No" are supported.
