# Control Cable vs Instrumentation Cable — How to Read Cores and Pairs

A four-core control cable and a two-pair instrumentation cable can each contain four insulated conductors. The difference becomes clear when you trace those conductors back to the drawing. A relay circuit may call for individually numbered cores. Two transmitter loops may require two separately identified twisted pairs.

The most useful document for resolving a vague order for “four-wire signal cable” is often the input/output list, together with the termination drawing.

## Start at the two ends of the cable

Control cables commonly carry commands, status indications or interlock signals. Instrumentation cables commonly connect measuring devices and control systems. Both families can include screens. A low operating voltage or a foil layer is a poor way to decide between them.

| Illustrative circuit | Schedule entry | Detail to verify |
| --- | --- | --- |
| Control panel to a valve relay box | 4C × 1.5 mm² | Core numbering, circuit voltage and assigned terminals |
| Two 4–20 mA loops from a junction box | 2P × 1.5 mm² | Twisted pairs, pair identification and screen arrangement |
| A communications link shown on the same drawing | Data cable, type pending | Protocol and required transmission characteristics |

Here C means core and P means pair, as defined in the example schedule. Check the project legend. The 1.5 mm² figure describes each conductor. The examples illustrate notation and leave conductor sizing to the project engineer.

## Why a four-core substitute can change the circuit

Suppose an instrument schedule reads **2 × 2 × 1.5 mm²**. The supplier offers **4 × 1.5 mm², overall screened**. The offer accounts for four conductors and a screen around the bundle. It gives no evidence that each signal wire is twisted with its own return.

Ask for a core lay-up drawing and a pair colour or numbering chart. The commissioning team should be able to follow loop A and loop B from one end to the other. Where the instrument specification limits capacitance or loop resistance, request the declared values with units and reference conditions.

If the drawing calls for individual pair screens, follow the [screen placement example](https://www.huanyucable.com/resources/individual-vs-overall-screen-instrumentation-cables). For a digital link, obtain the specified cable characteristics from the equipment documentation before considering a general-purpose pair.

## Read the Chinese factory reference alongside the original line

Chinese control cable offers often use **KVV** for PVC insulation and a PVC sheath, or **KYJV** for XLPE insulation and a PVC sheath. An instrumentation offer may carry a **DJYVP** reference. Ask for the manufacturer’s code key and drawing, particularly for pair grouping and the position of the screen.

For example, enter C-12 alongside KVV or KYJV and I-12 alongside the proposed DJYVP construction. Keep the original circuit tag on each quotation line. It lets the engineer find a discrepancy without having to interpret a new set of factory codes.

## Request a revision against the signal list

> For item I-12, please confirm two separately identified twisted pairs, each conductor 1.5 mm². Provide the pair schedule, screen arrangement and relevant electrical data. Keep the four-core relay cable under item C-12.

When preparing a [control and instrumentation cable enquiry](https://www.huanyucable.com/products/control-instrumentation-cables), attach the relevant drawing extract and indicate any spare cores or spare pairs. Remove unrelated project details before sharing the extract.
