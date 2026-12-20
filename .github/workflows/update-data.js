ibrahim adam
	
09:11 (0 minutes ago)
	
	
to me
name: Update Projects Data JSON

on:
  schedule:
    - cron: '0 0 * * *'
  workflow_dispatch:

permissions:
  contents: write

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Run JavaScript script
        run: node update-date.js

      - name: Commit and push changes
        run: |
          git config --local user.email "github-actions[bot]@https://github.com"
          git config --local user.name "github-actions[bot]"
          git add projects-data.json
          git diff --quiet && git diff --staged --quiet || (git commit -m "Update all projects data" && git push)

