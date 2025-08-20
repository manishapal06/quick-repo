function RepoCard({ repo }) {
  return (
    <div className="repo-card">
      <h2>{repo.name}</h2>
      <p>{repo.description || "No description"}</p>
      <p>⭐ {repo.stargazers_count} | 🍴 {repo.forks_count}</p>
      <a href={repo.html_url} target="_blank" rel="noreferrer">
        View Repo
      </a>
    </div>
  );
}

export default RepoCard;
