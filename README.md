# CARE Pressure Sore

Document pressure sores on a body map in CARE. CARE Pressure Sore lets nurses and doctors mark where each sore is on front and back body diagrams and record its size and condition. Each assessment is saved with the patient's record, so wound progress can be followed visit by visit.

![Marking pressure sores on the body map and recording their size and condition](https://raw.githubusercontent.com/ohcnetwork/care_pressure_sore_fe/care-3.1/docs/screenshots/charting.png)

## What you can do

- **Pick the location on a body map.** Tap a region on the front or back diagram, or choose it from the list, then select **Add sore**. The map has 40 regions, from head to feet.
- **Record each sore:**
  - **Size:** length and width in cm. The area in cm² is worked out for you.
  - **Exudate amount:** None, Light, Moderate or Heavy.
  - **Tissue type:** Closed, Epithelial, Granulation, Slough or Necrotic.
  - **Notes**, such as the exact site or the care plan.
- **Record several sores**, including more than one in the same region. Each is recorded and can be removed on its own.
- **See the whole picture.** Regions with a recorded sore are highlighted on the map, so you can see at a glance where the patient has sores.

## In the patient's record

After you save the form, the assessment appears in the encounter's **Responses**. It shows the body maps with every recorded location highlighted, next to the details of each sore. It is read-only, so it cannot be changed by mistake. When printed, the form includes the diagrams and a written summary of each sore.

![The saved pressure sore assessment in the encounter's Responses tab](https://raw.githubusercontent.com/ohcnetwork/care_pressure_sore_fe/care-3.1/docs/screenshots/saved-record.png)

## Good to know

- Fill in a new assessment at each review. Earlier assessments stay in the encounter's Responses, so you can compare a sore's size and tissue type over time.
- The body diagrams are the same ones CARE used in its earlier pressure sore chart, so they will look familiar.
- The body map also works with the keyboard. Move to a region and press Enter to select it.

## Getting started

CARE Pressure Sore needs CARE 3.1 or later.

1. A CARE administrator installs **CARE Pressure Sore** from the Apps page.
2. Whoever builds your forms opens a questionnaire in the questionnaire editor and adds a question of type **Group → Pressure sore chart**. It works in both encounter and patient questionnaires. They can also require at least one sore.
3. Clinicians fill the form from the patient's encounter as usual.

The assessment is stored as ordinary CARE questionnaire answers, so no extra server setup is needed.

---

For developers: [DEVELOPMENT.md](https://github.com/ohcnetwork/care_pressure_sore_fe/blob/care-3.1/DEVELOPMENT.md) covers setup, building, styling and the body map artwork, and [SCHEMA.md](https://github.com/ohcnetwork/care_pressure_sore_fe/blob/care-3.1/SCHEMA.md) describes the saved data. Licensed under MIT.
