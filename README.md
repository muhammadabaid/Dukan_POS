# Dukaan POS — v0.2 (Full Spec)

This version matches the complete architecture we defined together:
Dashboard, Sales, Reports, Customer Ledger, Inventory, and About — with
PIN login and owner/staff roles.

## Demo Login
- Owner PIN: 1234 (sees all 6 sections, including cost price/profit)
- Staff PIN: 0000 (sees only Dashboard, Sales, About)

## Setup (if you haven't already)
1. Install Node.js LTS from nodejs.org (only needed once per computer)
2. Open this folder in VS Code: File > Open Folder
3. Open the terminal: Terminal > New Terminal
4. Run:
       npm install
5. Run:
       npm run dev
6. Ctrl+click the localhost link that appears to open the app

## What's Implemented (with mock/demo data — no real database yet)
- PIN login with owner vs staff roles
- Dashboard: barcode scan + non-barcode image grid + live bill, cash/card/udhaar checkout
- Udhaar flow: search existing customer or add new one (name/phone/address required),
  soft warning (not a hard block) if it would exceed their credit limit
- Sales: transaction history list, searchable
- Reports (owner-only): day/week/month/custom range, totals, best/worst sellers,
  export button (not yet wired to a real PDF generator)
- Inventory (owner-only): barcode-first add flow with duplicate/restock detection,
  icon picker for non-barcode items, full product list with cost price & stock
- Customer Ledger (owner-only): balance list sorted highest-first, payment recording,
  credit limit display
- About: developer info placeholder — edit AboutScreen.jsx with your real details

## Not Yet Built (next steps)
- Real database (SQLite) — everything currently resets when you close the app
- Receipt printer integration
- Real photo upload for products (currently icon-only)
- PDF export for reports
