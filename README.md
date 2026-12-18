# Hide Onboarding Checklist

A [Spicetify](https://spicetify.app) extension that hides Spotify's "Getting started" onboarding checklist:

- the progress button (e.g. `1/4`) next to your avatar in the top bar,
- the checklist menu it opens,
- the "Getting started" shelf on the home page,
- the "You're making progress!" snackbar.

![preview](preview.png)

## Install

### Marketplace

Search for **Hide Onboarding Checklist** in the Spicetify Marketplace and click Install.

### Manual

```bash
cp hideOnboardingChecklist.js "$(spicetify path userdata)/Extensions/"
spicetify config extensions hideOnboardingChecklist.js
spicetify apply
```

## How it works

It injects CSS for the known elements and, in case Spotify renames its classes, also hides them by matching Spotify's own translated strings, so it works in every language.
