# 3.5 Core vs 4 Core Cable — What Size Is the Fourth Core?

A buyer receives a request for “3.5C × 95” and two possible order lines, **4 × 95 mm²** and **3 × 95 + 1 × 50 mm²**. The second line shows a smaller fourth core, a common feature of cables described as 3.5 core. Before ordering, ask for the actual size and function of that core. The shorthand alone cannot confirm either detail for this project.

## Where does the half-core description come from?

Some suppliers use 3.5C to describe three full-size conductors and a fourth conductor of reduced cross-section, often a reduced neutral. The cable still contains four physical cores. You can find entries written as “3.5 x 95” in [Polycab India’s low-voltage catalogue](https://cms.polycab.com/media/kb1l12kq/lt-catalogue-ord_17720_v2.pdf#page=49), for example.

The decimal is part of the catalogue description. Dividing 95 by two gives 47.5, but that arithmetic does not give you a conductor size to put on a purchase order. Ask for the manufacturer's full size table and the project's conductor schedule.

## Three lines that can appear in the same tender

These entries illustrate three different levels of information. They are independent examples.

| Schedule entry | What it establishes | What remains to be checked |
|---|---|---|
| 4 × 95 mm² | All four conductors have a nominal area of 95 mm² each. | Which function is assigned to each core? |
| 3.5C × 95 mm² | The entry uses a shorthand for the core arrangement. | What is the fourth conductor's specified size and duty? |
| 3 × 95 + 1 × 50 mm² | Three conductors are 95 mm² each and one is 50 mm². | What function does the drawing assign to the 50 mm² core? |

A schedule may also give separate columns for phase, neutral and protective conductors. Preserve those headings when sending the enquiry to a factory that uses a different notation. A quotation translated into a single size field can lose the distinction.

## Does the smaller core always serve as a neutral?

The engineer's drawing is the right place to confirm this. Keep **N** for neutral, **PE** for protective conductor and **PEN** for a combined protective and neutral function exactly as the project shows them. A note reading “PE sheath” describes polyethylene in a different context.

A photograph can show a visibly smaller core. It cannot establish its intended duty, its nominal area or whether a reduced neutral is suitable. Neutral current can be significant in installations with certain non-linear loads. If the proposal changes the neutral size, refer it to the project designer with the load and protection information. The [Electrical Installation Guide on neutral sizing](https://www.electrical-installation.org/enwiki/Sizing_the_neutral_conductor) explains why load characteristics matter.

## Check the quotation unit as well as the core sizes

For a single multicore cable, a 600 m route ordered as 600 m of finished cable includes the cores assembled inside that length. If a supplier returns separate single-core prices, the unit rate covers a different item. Ask whether the supplier has split the construction into separate cables or simply itemised its costing. Keep the original arrangement until the project team confirms any change.

## How to turn a brief enquiry into a clear order line

Assume the buyer has a 0.6/1 kV copper XLPE feeder and the bill of quantities (BOQ) says only “3.5C × 95, 600 m”. Ask one focused question before choosing a catalogue item.

> Please confirm the nominal area and function of the fourth core for feeder F12. If a separate protective conductor is required, please identify it on the drawing or schedule.

Suppose a revised drawing explicitly specifies three 95 mm² phase conductors and a 50 mm² neutral. The buyer can now record the approved information as follows.

**F12 · 0.6/1 kV · Cu/XLPE · 3 × 95 mm² phase + 1 × 50 mm² N · 600 m · drawing F12 revision C**

This line records only the information confirmed so far. The sheath, armour, applicable standard, identification and cut lengths still need their own entries. If the drawing instead specifies a full-size neutral, ask for a revised four-equal-core quotation and keep the earlier offer out of the final price comparison.

## How a Chinese factory might write feeder F12

Suppose the next revision confirms an unarmoured cable with a PVC sheath. A factory in China might then use **YJV 0.6/1 kV, 3 × 95 + 1 × 50 mm²**. Keep “50 mm² N” in the order description and show any separate protective conductor on its own line. If the project requires double steel tape armour, **YJV22** is a different construction to investigate. The 3.5C notation alone gives no instruction to add armour.

Keep the standard named by the project alongside F12. If the manufacturer cites [GB/T 12706.1-2020](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=7593C7389ACDA76E0D40F6985E3A839D) for a tender written to [IEC 60502-1](https://webstore.iec.ch/en/publication/64963), ask it to identify the basis for the proposed conductor construction, core identification and tests. The notation in the Indian catalogue cited above does not select the governing standard for another project.

Huanyu Cable can check the proposed core arrangement against revision C and review the required cuts for the 600 m order. The designer decides whether a reduced neutral is acceptable and where the protective conductor runs.

For a supplier's model reference, compare the core schedule with the [low-voltage XLPE examples](https://www.huanyucable.com/products/low-voltage-xlpe-power-cables). Use the [low-voltage RFQ checklist](https://www.huanyucable.com/resources/low-voltage-xlpe-cable-rfq-checklist) to finish the remaining fields.
