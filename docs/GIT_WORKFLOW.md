# Git & GitHub Guide for Beginners

This guide explains Git and GitHub in plain English, with step-by-step instructions.

## What is Git?

**Git** is a tool that tracks changes to your files. Think of it like an advanced "undo" system that:

- Remembers every change you've ever made
- Lets you go back to any previous version
- Helps you work with others without overwriting each other's work

When you "save" in Git, it's called a **commit**. Each commit is a snapshot of your project at that moment.

## What is GitHub?

**GitHub** is a website that stores your Git history in the cloud. Think of it as:

- A backup of your code in the cloud
- A way to share your project with others
- A place to collaborate with teammates

**Git** runs on your computer. **GitHub** is a website. They work together.

## Setting Up Your Game Project

### Option A: Fork the Template (Recommended)

"Forking" creates your own copy of the template on GitHub. This lets you:
- Pull updates from the original template later
- Keep your changes separate from the original

**Steps:**

1. Go to the template repository on GitHub
2. Click the **Fork** button (top right)
3. GitHub creates a copy in YOUR account
4. Clone YOUR copy:

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-GAME.git
cd YOUR-GAME
```

### Option B: Use Template (Clean Start)

Using the template button gives you a fresh start with no connection to the original:

1. Go to the template repository on GitHub
2. Click **Use this template** → **Create a new repository**
3. Name your repository and click **Create**
4. Clone it:

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-GAME.git
cd YOUR-GAME
```

### Option C: Create Fresh Repository

If you want to start completely fresh:

```bash
# Create a new folder
mkdir my-game
cd my-game

# Initialize Git
git init

# Create a repository on GitHub (website)
# Then connect your local folder to it:
git remote add origin https://github.com/YOUR-USERNAME/my-game.git
```

## Daily Git Workflow

### 1. Check What's Changed

Before doing anything, see what files have changed:

```bash
git status
```

This shows:
- **Modified files** (you changed them)
- **Untracked files** (new files Git doesn't know about)
- **Staged files** (ready to be committed)

### 2. Stage Your Changes

Tell Git which changes you want to save:

```bash
# Stage a specific file
git add maps/myNewMap.ts

# Stage all changes
git add .
```

"Staging" is like putting items in a shopping basket before checkout.

### 3. Commit Your Changes (Save Point)

Create a save point with a message describing what you did:

```bash
git commit -m "Add village map with shop and houses"
```

**Good commit messages:**
- "Add player character sprites"
- "Fix collision detection near water"
- "Implement inventory system"

**Bad commit messages:**
- "stuff"
- "changes"
- "asdfasdf"

### 4. Push to GitHub (Backup)

Upload your commits to GitHub:

```bash
git push
```

If it's your first push on a new branch:

```bash
git push -u origin main
```

### 5. Pull Latest Changes

If you work on multiple computers or with others, get the latest code:

```bash
git pull
```

## Quick Reference: Common Commands

| Command | What It Does |
|---------|--------------|
| `git status` | Show what files have changed |
| `git add .` | Stage all changes |
| `git add filename` | Stage a specific file |
| `git commit -m "message"` | Save a snapshot |
| `git push` | Upload to GitHub |
| `git pull` | Download from GitHub |
| `git log --oneline` | Show commit history |
| `git diff` | Show what's changed in files |

## Undoing Mistakes

### "I haven't committed yet and want to undo changes"

```bash
# Undo changes to a specific file
git checkout -- filename.ts

# Undo ALL uncommitted changes (careful!)
git checkout -- .
```

### "I committed but want to undo it"

```bash
# Undo the last commit but keep the changes
git reset --soft HEAD~1

# Undo the last commit and discard changes (careful!)
git reset --hard HEAD~1
```

### "I pushed and want to undo it"

Don't panic. Contact someone experienced - this can be tricky.

## Working with Branches

Branches let you work on features without affecting the main code.

### Create a New Branch

```bash
# Create and switch to a new branch
git checkout -b feature/new-map

# Or create then switch separately
git branch feature/new-map
git checkout feature/new-map
```

### Switch Between Branches

```bash
git checkout main           # Switch to main branch
git checkout feature/new-map  # Switch to feature branch
```

### Merge Your Branch

When your feature is done:

```bash
# Switch to main
git checkout main

# Merge your feature
git merge feature/new-map

# Push the updated main
git push
```

## Common Problems and Solutions

### "I made changes and can't switch branches"

Git won't let you switch branches if you have uncommitted changes. You have three options:

1. **Commit them:**
   ```bash
   git add .
   git commit -m "Work in progress"
   ```

2. **Stash them** (save for later):
   ```bash
   git stash              # Save changes
   git checkout main      # Switch branch
   git stash pop          # Bring changes back later
   ```

3. **Discard them:**
   ```bash
   git checkout -- .
   ```

### "Merge conflict"

This happens when two people changed the same lines. Git will mark the conflicts in the file:

```
<<<<<<< HEAD
Your changes
=======
Their changes
>>>>>>> branch-name
```

Edit the file to keep what you want, remove the markers, then:

```bash
git add .
git commit -m "Resolve merge conflict"
```

### "fatal: not a git repository"

You're not in a Git project folder. Either:
- `cd` into your project folder
- Run `git init` to make the current folder a Git repository

### "Permission denied" when pushing

You need to authenticate with GitHub. The easiest way is:

1. Install [GitHub CLI](https://cli.github.com/)
2. Run `gh auth login`
3. Follow the prompts

## GitHub-Specific Features

### Pull Requests

A "Pull Request" (PR) is a way to propose changes:

1. Create a branch and make changes
2. Push the branch to GitHub
3. Go to GitHub and click "New Pull Request"
4. Describe your changes
5. Someone reviews and merges them

### Issues

"Issues" are GitHub's task tracker:

- Report bugs
- Request features
- Track work to be done

### Releases

When your game is ready:

1. Go to your repository on GitHub
2. Click "Releases" → "Create a new release"
3. Tag it with a version (e.g., "v1.0.0")
4. Add release notes
5. GitHub creates downloadable archives

## Best Practices

1. **Commit often** - Small, frequent commits are easier to understand
2. **Write good messages** - Future you will thank present you
3. **Push regularly** - Don't lose work to a laptop crash
4. **Pull before you push** - Get others' changes first
5. **Use branches** - Keep experiments separate from stable code

## Glossary

| Term | Meaning |
|------|---------|
| **Repository (repo)** | A project tracked by Git |
| **Clone** | Download a copy of a repository |
| **Commit** | A saved snapshot of your changes |
| **Push** | Upload commits to GitHub |
| **Pull** | Download commits from GitHub |
| **Branch** | A parallel version of your code |
| **Merge** | Combine two branches together |
| **Fork** | Copy someone's repo to your account |
| **Pull Request** | Ask to merge your changes into another repo |
