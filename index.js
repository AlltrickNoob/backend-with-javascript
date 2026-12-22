require("dotenv").config();
const express = require("express");
const app = express();
const port = 3000;

const githubData = {
  login: "AlltrickNoob",
  id: 110453282,
  node_id: "U_kgDOBpViIg",
  avatar_url: "https://avatars.githubusercontent.com/u/110453282?v=4",
  gravatar_id: "",
  url: "https://api.github.com/users/AlltrickNoob",
  html_url: "https://github.com/AlltrickNoob",
  followers_url: "https://api.github.com/users/AlltrickNoob/followers",
  following_url:
    "https://api.github.com/users/AlltrickNoob/following{/other_user}",
  gists_url: "https://api.github.com/users/AlltrickNoob/gists{/gist_id}",
  starred_url:
    "https://api.github.com/users/AlltrickNoob/starred{/owner}{/repo}",
  subscriptions_url: "https://api.github.com/users/AlltrickNoob/subscriptions",
  organizations_url: "https://api.github.com/users/AlltrickNoob/orgs",
  repos_url: "https://api.github.com/users/AlltrickNoob/repos",
  events_url: "https://api.github.com/users/AlltrickNoob/events{/privacy}",
  received_events_url:
    "https://api.github.com/users/AlltrickNoob/received_events",
  type: "User",
  user_view_type: "public",
  site_admin: false,
  name: "Ansari Abdullah",
  company: null,
  blog: "",
  location: null,
  email: null,
  hireable: null,
  bio: null,
  twitter_username: null,
  public_repos: 16,
  public_gists: 0,
  followers: 0,
  following: 2,
  created_at: "2022-08-02T07:45:10Z",
  updated_at: "2026-12-16T14:03:41Z",
};

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/instagram", (req, res) => {
  res.send("__ansari__abdullah");
});

app.get("/login", (req, res) => {
  res.send("<h1>Please Login</h1>");
});

app.get("/admin", (req, res) => {
  res.send("<p>Abdullah aur Backend</p>");
});

app.get("/github", (req, res) => {
  res.json(githubData)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});
