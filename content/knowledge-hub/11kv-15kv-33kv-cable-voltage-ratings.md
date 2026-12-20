# 11 kV, 15 kV and 33 kV Cables — How to Read Voltage Ratings

An enquiry headed “11 kV cable” may be quoting the network voltage. A factory may reply with a designation such as 6.35/11 (12) kV. To decide whether that reply addresses the enquiry, find the **heading above the original number** and the cable rating required by the project specification.

## What did the original document actually say?

Three buyers send short messages. Each has a different piece of the design information.

| Original wording | What the buyer knows | First document to request |
|---|---|---|
| “11 kV system” on a single-line diagram | The diagram identifies the system voltage. | The feeder schedule and utility cable specification |
| “15 kV cable” in a tender heading | The tender uses a voltage label. Its convention is unclear. | The full specification, including any voltage class or insulation level requirements |
| “33 kV network” in a project summary | The network is described at project level. | The circuit data, earthing conditions and approved cable designation |

These are separate enquiries. A network voltage helps locate the right part of the project file. It leaves open several details that a manufacturer needs to quote a specific insulation design.

## How to read U₀/U (Uₘ)

Consider a datasheet marked **8.7/15 (17.5) kV**. In this AC rating convention the three values have distinct meanings.

| Symbol | In this example | Meaning |
|---|---|---|
| U₀ | 8.7 kV | Rated power-frequency voltage between a conductor and earth or a metallic screen |
| U | 15 kV | Rated power-frequency voltage between conductors |
| Uₘ | 17.5 kV | Highest system voltage for which the equipment is intended, under the relevant rating convention |

Read the three figures together. For example, 17.5 kV in brackets is the highest system voltage in this designation. A buyer who copies it into a field headed “Rated voltage U” has changed the meaning of the entry.

The numbers describe the electrical rating. They do not give the commissioning test voltage, the impulse withstand level or a continuous current rating. Those belong in separate fields. See the [guide to cable ratings](https://www.elandcables.com/the-cable-lab/faqs/faq-what-are-cable-ratings) for the terminology.

## What a manufacturer may put on the datasheet

Here are three published examples that show how complete markings appear. Use these links to inspect the voltage field on each sheet. Each sheet describes a separate product. Avoid pairing them automatically with the three enquiries above.

- [6.35/11 (12) kV](https://www.elandcables.com/media/bkyjv0gp/bs-6622-xlpe-pvc-6-35-11kv-cable-datasheet.pdf#page=1) includes the conductor-to-earth rating as well as the conductor-to-conductor value.
- [8.7/15 (17.5) kV](https://www.elandcables.com/media/slujg2j1/bs-6622-xlpe-pvc-15kv-cable-datasheet.pdf#page=1) explicitly identifies the rating convention. Keep a tender phrase such as “15 kV class” intact until the applicable specification explains it.
- [19/33 (36) kV](https://www.elandcables.com/media/pymlmptl/bs-6622-xlpe-pvc-medium-voltage-19-33-36kv-cable-datasheet.pdf#page=1) illustrates why a buyer should preserve both 33 and the parenthesised 36 when transcribing a quotation.

Check the standard and edition on the offered design. For example, [IEC 60502-2](https://webstore.iec.ch/en/publication/95394) states a scope through a rated voltage of 30 kV with Uₘ of 36 kV. Seeing “36” in the last field of a 19/33 (36) kV marking is insufficient evidence that the complete cable falls within that scope. Ask for the product standard actually used and any project-specific requirements.

## When the bill of quantities (BOQ) and drawing use different numbers

Suppose the drawing says “11 kV feeder” and the purchasing spreadsheet says “15 kV cable”. Keep both entries. They might refer to different quantities or follow different conventions. Replacing either number before clarification can hide a genuine discrepancy.

1. Match the feeder tag and revision on both documents. Check whether a later addendum changed the cable requirement.
2. Ask the project engineer to identify the required cable rating, maximum system voltage, earthing arrangement and relevant earth-fault conditions, including clearance time where applicable.
3. Ask each supplier to quote against that same written basis. Keep any alternative in a separate row with its governing standard.
4. Before accepting the offer, check that the cable and accessory schedules use compatible requirements. Route discrepancies to the people responsible for their design.

## What if a factory offers a Chinese 35 kV cable for a 33 kV tender?

Consider a separate Gulf substation tender that expressly calls for **19/33 (36) kV armoured cable to [BS 6622](https://knowledge.bsigroup.com/products/electric-cables-armoured-cables-with-thermosetting-insulation-for-rated-voltages-from-3-8-6-6-kv-to-19-33-kv-requirements-and-test-methods)**. A proposal marked **26/35 kV** changes the voltage designation. A higher number cannot resolve the differences in insulation design, test requirements or accessory fit. Keep the original bid line and request a separate deviation sheet if alternatives are allowed.

[GB/T 12706.2-2020](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=FF02D64568B22C7D9BF3462B27B2CB8E) covers the 6–30 kV range, with a maximum Uₘ of 36 kV. [GB/T 12706.3-2020](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=7FAA6F37980B7F595A52ADC60A3FA8E0) covers the 35 kV class with Uₘ of 40.5 kV. Neither scope statement establishes compliance with this BS tender. A familiar model such as **YJV22** identifies a double steel tape construction but leaves the voltage rating and acceptance basis to be checked separately.

For a review by Huanyu Cable in China, keep the utility specification, conductor size, core count and screen requirements attached to the original voltage designation. Ask the factory to identify which design it has priced and which production checks or test records are still pending. Only the authorised project reviewer can accept a departure from the tender.

A useful comparison sheet has one row per requirement.

| Buyer’s field | What the factory should return |
|---|---|
| Original feeder and document revision | The exact item to which the offer applies |
| Cable voltage designation | Complete marking and the meaning of each value |
| Standard and project additions | Edition used and any deviations requiring approval |
| Accessory interface | Relevant cable dimensions and tolerances for the accessory supplier |

A match in the voltage row closes one question. If the standard or the accessory interface still differs, keep that item open and identify who needs to approve it.

## A short clarification for the project engineer

> The single-line diagram for feeder M04 states 11 kV. The BOQ heading reads “15 kV cable”. Please confirm the required cable designation, the applicable standard and the governing document revision. Please also identify any utility requirements for earthing and earth-fault duration.

Once the rating is confirmed, the [medium-voltage XLPE cable page](https://www.huanyucable.com/products/medium-voltage-xlpe-power-cables) helps organise the conductor, screen and core details. For enquiries received only as “35 kV cable”, use the [separate 35 kV quotation guide](https://www.huanyucable.com/resources/what-we-check-when-mv-cable-rfq-only-says-35-kv).
