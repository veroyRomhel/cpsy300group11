
# Azure Teardown Runbook — Group 11

## Purpose

This runbook documents how to remove the Azure resources created during
Phases 1, 2, and 3 of the CPSY 300 team project.

## Prerequisites

- Complete the live project presentation.
- Capture all required project evidence.
- Open Azure Cloud Shell using Bash.
- Confirm the correct Azure subscription is selected.
- Ensure the account has the required deletion and purge permissions.

## Teardown Commands

```bash
RG=rg-cpsy300-project-group11
APP=fn-recipes-group11-1116
CA=ca-recipes-group11
LANGRES=lang-recipes-group11-1116

# 1 · AI Language: note its region, delete it, then purge it
LANG_LOC=$(az cognitiveservices account show -g $RG -n $LANGRES --query location -o tsv)
az cognitiveservices account delete -g $RG -n $LANGRES
az cognitiveservices account purge -g $RG -n $LANGRES -l $LANG_LOC

# 2 · Key Vault
az keyvault delete -n kv-group11-1116
az keyvault purge -n kv-group11-1116
az keyvault list-deleted -o table

# 3 · Delete the project resource group
az group delete -n $RG --yes

# 4 · Verify the teardown
az group list -o table
az cognitiveservices account list-deleted -o table
```

## Command Explanations

- The resource variables identify Group 11's Azure resources.
- The Language location command retrieves the region of the AI Language resource before deletion.
- The Language delete command removes the active AI Language resource.
- The Language purge command permanently removes the soft-deleted Language resource.
- The Key Vault delete command removes the active Key Vault.
- The Key Vault purge command permanently removes the soft-deleted Key Vault.
- The Key Vault list-deleted command verifies that the vault is no longer soft-deleted.
- The resource group delete command removes the project resource group and all remaining resources inside it.
- The group list command verifies that the project resource group no longer exists.
- The Cognitive Services list-deleted command verifies that the Language resource is no longer soft-deleted.

## GitHub OAuth Cleanup

1. Open GitHub Settings.
2. Navigate to Developer settings.
3. Select OAuth Apps.
4. Select cpsy300-group11-signin.
5. Delete the OAuth application.

The GitHub project repository must be retained.

## Required Evidence

- Screenshot 9: Azure teardown verification.
- Screenshot 10: GitHub OAuth application deletion evidence.

## Warning

Only execute these commands after the live presentation.
Deleting and purging resources is permanent and will make the deployed
application unavailable.

If a deletion or purge fails, investigate the error before continuing.
Key Vault purge protection or insufficient permissions may prevent
immediate permanent deletion.
