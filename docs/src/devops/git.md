# Git

- **Git is a distributed version control system.** (unlike tortoise SVN)
- GitHub is a cloud-based platform that hosts Git projects online so teams can collaborate.

::: details centralised vs distributed
![](https://ecanarys.com/assets/images/blogs/5w.jpg)
![](https://k21academy.com/wp-content/uploads/2020/07/dvcs.png)
:::

![](https://media.geeksforgeeks.org/wp-content/uploads/20260603161246479715/aaa.webp)

<MyYoutubeComponent video-id="e9lnsKot_SQ" title="How Git Works: Explained in 4 Minutes"/><br/>

## Setup using git bash

- [Adding an existing project to GitHub using the command line](https://docs.github.com/en/github/importing-your-projects-to-github/adding-an-existing-project-to-github-using-the-command-line)

```sh
git init
git add .
git commit -m "init commit"
git remote add origin https://github.com/[username]/[reponame].git
git remote -v
git push origin master
git branch --set-upstream-to=origin/master

<!-- if unrelated history error -->
git pull origin master
git pull --allow-unrelated-histories
```

::: details git flow
![](https://cdn.hashnode.com/res/hashnode/image/upload/v1695732166745/2099e3d3-ad17-4e8a-b851-e6d7ea20b285.png)
![](https://media2.dev.to/dynamic/image/width=800%2Cheight=%2Cfit=scale-down%2Cgravity=auto%2Cformat=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fkoksetkyx7t6m69m5rcr.png)
:::

## Git commands

```sh
git fetch --all -p; git pull; git status;
git merge origin/main
git push
```

### git reset

```sh
# remove all local changes
git reset --hard                  
# overwrites all local master changes with remote(origin) master
git reset --hard origin/master
```

### git branch

```sh
git branch      //Show all local branches
git branch -r   // Show all remote branches
git branch -a   // Show all local as well as remote branches
```

### git remote

```sh
git remote
git remote -v
```

### git stash

[tutorial - git stash](https://www.atlassian.com/git/tutorials/saving-changes/git-stash)

```sh
git stash save "message"
git stash list
git stash           # tracked files
git stash -u		# tracked and untracked files
git stash -a		# tracked, untracked and ignored files
```

### git tags

```sh
git push --tags
git fetch --tags
git fetch --tags --all --prune
git tag -d v0.1.2					# Delete tag locally
git tag -a <tag_name> -m "message"	# Create tag locally
git push origin :v0.1.2				# Delete tag on origin
git push origin v0.1.2				# Create tag on origin
```

git tag pointing to old commit

```sh
# Delete the tag on any remote before you push
git push origin :refs/tags/<tagname>

# Replace the tag to reference the most recent commit
git tag -fa <tagname>

# Push the tag to the remote origin
git push origin master --tags
```

## What's Next

### How to manage multiple GitHub accounts on a single machine with SSH keys

- [How to manage multiple GitHub accounts on a single machine with SSH keys](https://gist.github.com/oanhnn/80a89405ab9023894df7?permalink_comment_id=6312847)

### Deleting your git commit history without removing repo on Github

```git
rm -rf .git
git init
git checkout -b init-branch
git add .
git commit -m "init repo"
git remote add origin github.com:<username>/<repo>.git
git push -u --force origin init-branch
```
