ibrahim adam
	
09:01 (0 minutes ago)
	
	
to me
const fs = require('fs');

const USERNAME = 'aatifgeddo-dot';
const API_URL = `https://github.com{USERNAME}/repos?per_page=100&sort=updated`;

async function fetchAllProjects() {
  const response = await fetch(API_URL, {
    headers: {
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'GitHub-Actions-Script'
    }
  });

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
  }

  const repos = await response.json();

  const projects = repos
    .filter(repo => !repo.fork) // Excludes forked repos; remove this line if you want all repos
    .map(repo => ({
      name: repo.name,
      description: repo.description || '',
      repoUrl: repo.html_url,
      liveUrl: repo.homepage || `https://${USERNAME}.github.io/${repo.name}/`,
      language: repo.language,
      updatedAt: repo.updated_at,
      pushedAt: repo.pushed_at
    }));

  const output = {
    lastUpdated: new Date().toISOString(),
    totalProjects: projects.length,
    projects: projects
  };

  fs.writeFileSync('projects-data.json', JSON.stringify(output, null, 2));
  console.log(`Successfully saved ${projects.length} projects to projects-data.json`);
}

fetchAllProjects().catch(err => {
  console.error(err);
  process.exit(1);
});

