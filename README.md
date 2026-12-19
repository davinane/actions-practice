# Actions Practice

A beginner-friendly Node.js HTTP API with automated unit and integration tests and a GitHub Actions CI pipeline. It uses Node.js built-in modules, so you do not need third-party packages.

## 1. Run locally

Use Node.js 22 or newer. From the project directory:

```sh
npm ci
npm run check
npm test
npm start
```

Open these URLs in your browser or test them with curl:

| Endpoint | Expected response |
|---|---|
| http://127.0.0.1:3000/ | {"message":"Hello, GitHub Actions!"} |
| http://127.0.0.1:3000/health | {"status":"ok"} |
| http://127.0.0.1:3000/api/add?a=7&b=5 | {"result":12} |

Stop the server with Ctrl+C.

## 2. Copy to your existing repository

Extract the ZIP contents into your existing local actions-practice directory. Include the hidden .github directory and .gitignore file. The ZIP does not include a .git directory, so your existing Git history is preserved. If a README.md already exists, you may replace it with this project README or merge their contents.

Check that Git is connected to your remote:

```sh
git remote -v
git status
git add .
git commit -m "Add Node.js API and GitHub Actions CI"
git push -u origin main
```

If you have not configured the remote, run the following once before pushing:

```sh
git remote add origin https://github.com/davinane/actions-practice.git
git branch -M main
```

## 3. Observe CI

Go to your GitHub repository, open the Actions tab, and select the Node.js CI workflow. It runs on pushes to main and pull requests targeting main. You can also trigger it from the Actions tab using Run workflow. The matrix runs identical checks in separate jobs on Node.js 22 and 24.

Each job checks out the source, installs dependencies using the committed lockfile, checks JavaScript syntax, and runs the tests. The pipeline should pass when the application is correct.

## 4. Practice a failed CI run

Create a branch:

```sh
git switch -c practice/failing-test
```

In src/app.js, change the add function's return statement from `return a + b;` to `return a - b;`. Run npm test locally and observe the failure.

```sh
git add src/app.js
git commit -m "Practice a failing test"
git push -u origin practice/failing-test
```

Open a pull request from practice/failing-test into main on GitHub. Watch the CI checks fail. (Branch pushes outside main alone do not trigger this workflow.)

Then change the return statement back to `return a + b;`.

```sh
npm test
git add src/app.js
git commit -m "Fix addition logic"
git push
```

The pull request checks should pass on the new commit. Merge the pull request only after you confirm the checks are green.

## Project structure

```text
actions-practice/
  .github/workflows/ci.yml
  .gitignore
  package.json
  package-lock.json
  README.md
  src/
    app.js
    server.js
  test/
    app.test.js
```

## Next exercises

- Add Node.js coverage using `node --test --experimental-test-coverage`.
- Upload a test report as a workflow artifact.
- Add a separate Docker build job.
- Configure branch protection to require successful CI checks before merging (if supported by your repository's plan and settings).
