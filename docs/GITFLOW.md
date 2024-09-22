# GitFlow Workflow for the API Project

## Introduction

GitFlow is a workflow for Git that uses branches to manage software development. It provides a structured approach for developing and maintaining code.

## Main Branches

- **`main`**: Contains the production-ready code. It should always be stable.
- **`develop`**: Contains the development code. This is where new features are integrated before being released to production.

## Types of Branches

### 1. Feature Branches

Used to develop new features or improvements.

- **Creating a branch**:

  ```bash
  git checkout -b feature/new-feature develop
  ```

- **Merging**:
  Once the feature is complete, merge it into `develop`:
  ```bash
  git checkout develop
  git merge feature/new-feature
  ```

### 2. Hotfix Branches

Used to fix critical bugs in the production code.

- **Creating a branch**:

  ```bash
  git checkout -b hotfix/critical-fix main
  ```

- **Merging**:
  After the fix is complete, merge it into both `main` and `develop`:
  ```bash
  git checkout main
  git merge hotfix/critical-fix
  git checkout develop
  git merge hotfix/critical-fix
  ```

### 3. Release Branches

Used to prepare a new version for production.

- **Creating a branch**:
  When ready to release a new version, create a release branch:

  ```bash
  git checkout -b release/v1.0 develop
  ```

- **Merging**:
  Once the release is ready:
  ```bash
  git checkout main
  git merge release/v1.0
  git checkout develop
  git merge release/v1.0
  ```

## Workflow Summary

1. **Create a `feature` branch** to develop new features.
2. **Make changes and commits** in the `feature` branch.
3. **Merge the `feature` branch** into `develop` once the feature is complete.
4. **Create a `release` branch** when preparing a new version.
5. **Merge the `release` branch** into both `main` and `develop` when ready for production.
6. **Create a `hotfix` branch** for critical bug fixes directly from `main` when necessary.

## Additional Notes

- Make sure to run tests in both `feature` and `release` branches before merging.
- Use clear and descriptive commit messages to keep a well-organized history.
