# Wasil in one Colab notebook

[**Open the one-notebook route in Colab**](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/one-notebook/Wasil_One_Notebook.ipynb) · [Download the notebook on GitHub](labs/one-notebook/Wasil_One_Notebook.ipynb) · [Separate lab route](README.md)

Choose **one** route. This is the same four-day cumulative project in one notebook. The original standalone labs still work the same way; their daily ZIP handoff instructions do **not** apply here.

| Day | Build in the same notebook | What to record in your GitHub progress log |
|---|---|---|
| 1 | Run Setup and Day 1. Customize the team name and assistant introduction in Lab 1.3; finish 1.4. | Prompt change and one test result. |
| 2 | Open the **same Drive copy** and continue under Day 2. Choose the agent step limit in Lab 2.4. | Step limit and one observed tool outcome. |
| 3 | Continue under Day 3. Compare thresholds and choose one in Lab 3.4. | Threshold and one citation or abstention you verified. |
| 4 | Continue under Day 4. Record the three evidence activities, then run Lab 4.4. | Final evaluation, service test and release link. |

## Start and save

1. Open Colab, select **File → Save a copy in Drive**, and keep that copy for all four days. Use a CPU runtime and run **Setup** before the first activity. You need internet access for initial setup, but no model key or paid plan.
2. Use the Table of contents and run the current day's cells in order. The next day's code is already below yesterday's; edit it in place. If you want to add practice code, insert a cell under that day. Do not copy cells from the separate notebooks into this one.
3. Commit a short progress note in your team's GitHub README each day. Saving a Drive notebook is not a GitHub Commit. Use [the GitHub commit steps](SUBMISSION.md#daily-commits), but **ignore the daily ZIP column**.
4. If the runtime disconnects, open the same saved notebook, run Setup and rerun completed cells from Day 1 in order to rebuild the project state. Drive preserves your code, not runtime memory. **No daily files need to be downloaded or uploaded.**

## Day 4 submission

1. Finish Labs 4.1–4.4. The final cell automatically uses the Day 3 settings and the three Day 4 activity records, runs service checks and exports `Wasil_Day4.zip`. If the download does not start, use **Files → wasil-ae203-ba00f32a → labs → Wasil_Day4.zip → Download**.
2. Download the executed notebook through **File → Download → Download .ipynb**. Extract the final ZIP. Commit the extracted project and executed notebook to your team repository, keeping the generated run instructions, your progress notes and the original folder structure. Verify `project.json`, `evidence/`, the service, tests and `runs.jsonl`.
3. Tag the final commit `v1.0`. Send the team repository link, the release link and the actual final ZIP via the instructor's designated channel. Follow [the existing submission guide from the extract step onward](SUBMISSION.md#day4-submit); skip its four-file upload step, which is only for the separate labs.

Use synthetic training examples only. Do not upload keys or personal data. Reference results are for comparison, not a passing grade.
