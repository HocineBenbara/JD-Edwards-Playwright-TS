# JD Edwards EnterpriseOne · TC051–TC060

[Français](#français) · [English](#english) · [Commandes PowerShell / PowerShell commands](#powershell)

## Français

Ces dix contrôles Playwright vérifient les sessions EnterpriseOne, l’isolation des tests, la reprise après échec et les preuves d’exécution. Ils s’exécutent séparément des 50 tests métier et des deux tests d’authentification. Un contrôle qui fait volontairement échouer un scénario (PROBE055) ne signale pas un défaut de JD Edwards.

### Démarrage

Depuis la racine du projet, lance `npm run controles` pour les dix contrôles ou `npm run cas -- TC057` pour un seul. Sous Windows, tu peux aussi ouvrir [Lancer.cmd](Lancer.cmd) et choisir **1** pour TC051. Le lanceur utilise la même configuration.

**Exécute une seule suite à la fois.** La démo Steltix est partagée et chaque contrôle lance de vraies sessions EnterpriseOne dans un processus enfant.

### Interpréter les résultats

| Cas | Contrôle | Résultat attendu |
|---|---|---|
| TC051 | Connexion isolée | TC030 s’exécute dans un processus et un navigateur indépendants, avec une seule connexion automatique. |
| TC052 | Réutilisation de session | TC031 et TC033 partagent une seule connexion EnterpriseOne dans le même worker. |
| TC053 | Navigation | Après l’ouverture de P01012 puis P4310, le menu *Open Applications* ramène à Work With Addresses. |
| TC054 | Isolation des filtres | Un filtre QA_AUTO_ disparaît après la fermeture du formulaire. P01012 rouvert affiche des lignes. |
| TC055 | Reprise après échec | PROBE055 échoue volontairement avec capture, vidéo et trace, puis TC030 et TC031 réussissent. |
| TC056 | Rapports individuels | Chaque scénario de TC007 à TC010 produit un rapport, une capture et une vidéo valides. |
| TC057 | Liens vers les preuves | Les liens locaux du rapport TC030 ouvrent la capture et la vidéo. Les deux médias se chargent. |
| TC058 | Confidentialité de la vidéo | Avec `JDE_REVIEW=1` et le navigateur visible, regarde toute la vidéo et donne ton verdict dans les cinq minutes. Sans revue humaine, le contrôle est ignoré. |
| TC059 | Conservation de l’historique | Deux exécutions ont des noms de fichiers distincts. Les empreintes SHA-256 confirment que les preuves initiales restent intactes. |
| TC060 | Organisation des résultats | `Test_Results` contient Playwright, Reports, Screenshots, Videos et, après un échec, Traces, avec les bonnes extensions. |

**Comment compter les résultats** — Utilise la synthèse finale du processus principal. Les rapports des processus enfants sont marqués *Auxiliaire* et n’entrent pas dans le bilan. Pour TC055, le rapport rouge de PROBE055 est attendu et conservé. Le verdict à retenir est celui de TC055.

## English

These ten Playwright checks cover EnterpriseOne sessions, test isolation, failure recovery and execution evidence. They run separately from the 50 business tests and two authentication tests. A check that deliberately fails a scenario (PROBE055) does not report a JD Edwards defect.

### Getting started

From the project root, run `npm run controles` for all ten checks or `npm run cas -- TC057` for a single check. On Windows, you can also open [Lancer.cmd](Lancer.cmd) and choose **1** for TC051.

**Run one suite at a time.** The Steltix demo is shared and every check starts real EnterpriseOne sessions in a child process.

### Interpreting results

| Case | Check | Expected outcome |
|---|---|---|
| TC051 | Isolated sign-in | TC030 runs in an independent process and browser with exactly one automatic sign-in. |
| TC052 | Session reuse | TC031 and TC033 share one EnterpriseOne sign-in in the same worker. |
| TC053 | Navigation | After opening P01012 then P4310, the *Open Applications* menu returns to Work With Addresses. |
| TC054 | Filter isolation | A QA_AUTO_ filter is gone once the form is closed. The reopened P01012 lists rows. |
| TC055 | Failure recovery | PROBE055 deliberately fails with screenshot, video and trace, then TC030 and TC031 pass. |
| TC056 | Individual reports | Each scenario from TC007 to TC010 produces a valid report, screenshot and video. |
| TC057 | Evidence links | Local links in the TC030 report open the screenshot and video. Both media files load. |
| TC058 | Video privacy | With `JDE_REVIEW=1` and a visible browser, watch the full video and submit your verdict within five minutes. Without human review the check is skipped. |
| TC059 | History preservation | Two runs produce distinct filenames. SHA-256 hashes confirm the original evidence is unchanged. |
| TC060 | Results directory structure | `Test_Results` holds Playwright, Reports, Screenshots, Videos and, after a failure, Traces, with the right extensions. |

**Counting results** — Use the final summary from the parent process. Child-process reports are marked *Auxiliaire* and are excluded from the totals. For TC055, the red PROBE055 report is expected and retained. Use the final TC055 verdict.

## PowerShell

Depuis la racine du projet · From the project root

| Commande / Command | Objectif | Purpose |
|---|---|---|
| `npx playwright test -c controles/config.ts --list` | Lister les dix contrôles | List all ten checks |
| `npx playwright test -c controles/config.ts --grep TC051` | Lancer TC051 | Run TC051 |
| `npx playwright test -c controles/config.ts --workers=1` | Exécuter les dix contrôles en série | Run all ten checks sequentially |
| `$env:JDE_REVIEW='1'; $env:JDE_HEADED='1'; npx playwright test -c controles/config.ts --grep TC058` | Revue humaine de la vidéo | Human video review |

[README du projet / Project README](../README.md)
