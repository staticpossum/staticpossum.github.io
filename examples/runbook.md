# Hyper-V switch cutover and domain client validation

I recorded the host route and session state before moving guest traffic. The client checks took place after Windows setup and the domain join.

## Before the change

1. Confirm the approved guest uplink, physical VLAN placement and rollback path. Identify the adapter carrying management traffic.
2. Compare both default routes and check the selected return route to the management client. Record the host address, gateway, DNS and HTTPS result.
3. Stop if the guest uplink is in use for management or the expected return path is uncertain.

## Change and acceptance checks

1. Give the management route preference. Recheck the selected path before binding the guest uplink.
2. Create the external switch on the dedicated adapter with host sharing disabled. Compare management settings and repeat the session and HTTPS checks before moving guests.
3. For an access port on the intended VLAN, attach untagged guest adapters. Check the client lease and gateway. Keep DHCP addressing and configure domain DNS.
4. Verify the directory service locator record. After joining, check the secure channel and test connectivity to the domain services.

## Recorded results

The host session stayed connected and the host HTTPS request returned 200. These two lines are from the later Windows client validation transcript.

```text
Guest HTTPS status: 200
The client secure channel, domain DNS, expected routes and DC port checks passed.
```

For interactive authentication, sign in with a permitted domain user and check the identity and Kerberos tickets in that session. The machine trust check alone cannot confirm an interactive sign-in.

## If validation fails

Stop the cutover. Use the approved recovery path to return affected guests to their previous switch and tagging settings. Reverse only the approved adapter changes as needed. Recheck the original route, management session and outbound connectivity before retrying.

## Related validation example — Salt file baseline

The lab script checked the target identity and key fingerprints, then ran the preview and apply in sequence. These shortened commands show how to run the steps manually. Replace the example ID only with an approved, enrolled test minion.

```sh
salt 'example-server' state.apply vdi.baseline test=True
# Review the proposed folder and file. Apply only after approval.
salt 'example-server' state.apply vdi.baseline
```

The following counts summarize the live Windows Server exercise. The example commands use a substituted target and omit the controller’s output options.

| Check | Proposed | Applied |
| --- | ---: | ---: |
| Initial preview and deployment | 2 | 2 |
| Repeat | — | 0 |
| Preview and repair after a deliberate edit | 1 | 1 |
| Final repeat | — | 0 |

The script checked that preview left the edit intact. Repair restored the original file hash. The script used PowerShell Direct to confirm the file contents and service status through a separate management path. This test covered the file baseline only.
