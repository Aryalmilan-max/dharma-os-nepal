# Example checklist for a fictional school

Cloud Hill Example School, its location and the inspection below are fictional.
Use a fresh practice plan and keep it separate from real records.

1. In **Organizations**, choose **Small organization** and the **School / training / university**
   organization type. Select **Build assessment**, then **Review findings**.
2. In **Assessment review**, enter `EXAMPLE – Cloud Hill School` as the case
   reference, `Example Ward` as the locality and `December 2026 AD` as the
   period. Select **Save case context**.
3. Under **Edit a finding**, choose **Support and asset lifecycle**.
   Suppose the asset register lists a projector but the inspection
   confirms its support contact is missing. Choose **GAP** and enter that reason.
   Leave unrelated items at **NOT_ASSESSED**.
4. Select **Add evidence**. Enter `Example lab inspection` as the reference,
   `Room 2, row 4` as the locator, `2026-12-01` as the check date and
   `Projector has no support contact` as the finding. Without an
   inspection or other evidence, leave the item **NOT_ASSESSED**.
5. Set the owner to `Lab coordinator`, next action to `Assign a support contact
   and repeat the room check` and target to `2026-12-15`. Select **Save finding**
   and **Download Markdown report**.

Open `organization-decision-report.md`. Expect **GAP: 1**, the inspection
reference and an action for the lab coordinator with the target date. The report
still says **HUMAN DECISION REQUIRED**. Use **Download JSON** to reopen the
practice assessment later.
