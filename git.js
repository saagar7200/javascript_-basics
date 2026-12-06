//? git -> vcs
//? vcs : version control system
//*  -> system that tracks the changes made to files over time.

//? git & github

//* install
// https://git-scm.com

//? configure git
//* git config --global --list

//* git config --global user.name "<your_name>"
//* git config --global user.email "<your_email>"
//* git config --global init.defaultbranch  main
//* git config --global pull.rebase  false

//? git 3-stage workflow

//* 1. working directory

//* 2. staging Area (index) -> ready state

//* 3. Repository (Repo)

//? initialized empty git repo
//* git init

//! wd -> staging -> repo
//! modify -> stage -> commit

//? move selected changes to staging area
//* git add <file_path>
//* git add .
//? save staged changes in git history
//* git commit -m "<commit_message>"

//? check repo status
//* git status

//* git diff

//* git diff --staged

//? commit history
//* git log
//* git log --oneline

//? ignore files
// .gitignore

//* Branching in git
// independent line of development in a repo

//? git branch

//? git branch <branch_name>

//? git switch <branch_name>

//? git branch -d <branch_name>

//? git branch -D <branch_name> -> force delete

//* merge
//? git merge <branch_name>

//* types of merge
//? 1. fast-forward
// a-> b -> c <- main
//           c ->d -> e <- test
// a-> b -> c
//           c ->d -> e <- test <- main

//? 2. three-way merge
// a-> b -> c  -> f -> g<- main
//          c ->d -> e <- test

// a-> b -> c -> f -> g
//                       => M -> merge commit
//           c ->d -> e

//* github

//* working with remote repo
//? git remote add origin <origin_url>
//? git remote -v  -> list remote url

//? git push origin <branch_name>
//? git pull origin <branch_name>

//* pull request

//* stash
//? git stash -> add changes to stash
//? git stash push -m "<message>"
//? git stash list ->  show shaved stashes
//? git stash apply -> apply most recent stash
//? git stash pop -> apply & remove most recent stash
//? git stash drop ->
//? git stash clear ->

// git remote changes form github.

//todo: merge conflict

//todo: git restore , reset , revert

//todo: rebase , cherry-pick
