"use client";

import type { EhrPatient, EhrVitalKey } from "../types";
import { ioTotals, vitalFlags } from "../model";
import { Badge, Btn, EField, Empty, Panel, Table, Td, useEhr } from "../ui";

const FIELDS: { key: EhrVitalKey; label: string; unit: string; placeholder: string }[] = [
  { key: "bp", label: "Blood pressure", unit: "mmHg", placeholder: "120/80" },
  { key: "pulse", label: "Pulse", unit: "beats/min", placeholder: "72" },
  { key: "resp", label: "Respirations", unit: "breaths/min", placeholder: "16" },
  { key: "temp", label: "Temperature", unit: "°F", placeholder: "98.6" },
  { key: "spo2", label: "SpO2", unit: "%", placeholder: "98" },
  { key: "pain", label: "Pain", unit: "0 to 10", placeholder: "0" },
  { key: "weight", label: "Weight", unit: "lb", placeholder: "160" },
  { key: "height", label: "Height", unit: "in", placeholder: "66" },
];

/** The flag that matches a field, if any, so the cell can be drawn red. */
function cellFlag(key: EhrVitalKey, flags: string[] | undefined): string | undefined {
  const words: Record<EhrVitalKey, string> = { bp: "BP", pulse: "Pulse", resp: "Respirations", temp: "Fever|Temperature", spo2: "SpO2", pain: "pain", weight: "", height: "" };
  const w = words[key];
  return w ? flags?.find((f) => new RegExp(w).test(f)) : undefined;
}

export function VitalsTab({ p }: { p: EhrPatient }) {
  const { cmd, openForm } = useEhr();
  const draft = p.vitalsDraft ?? {};
  const hasDraft = Object.values(draft).some((v) => v !== undefined && v !== "");
  const preview = vitalFlags(draft);
  const rows = p.vitals ?? [];
  const io = p.io ?? [];
  const totals = ioTotals(p);
  const allergies = p.allergies ?? [];
  return (
    <div className="grid gap-2 p-3 xl:grid-cols-[minmax(0,1fr)_320px]">
      <div className="flex min-w-0 flex-col gap-2">
        <Panel
          title="Enter vital signs"
          right={
            <>
              <Btn small tone="warn" icon="alert" onClick={() => openForm("ehr.notify", { patient: p.id })}>
                Notify…
              </Btn>
              <Btn small tone="primary" icon="check" disabled={!hasDraft} onClick={() => cmd("ehr.vitals.file", p.id)}>
                File vitals
              </Btn>
            </>
          }
        >
          <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
            {FIELDS.map((f) => (
              <div key={f.key}>
                <EField target={`${p.id}.v.${f.key}`} value={draft[f.key]} label={`${f.label} (${f.unit})`} placeholder={f.placeholder} mono />
              </div>
            ))}
          </div>
          {preview.length > 0 && (
            <div className="mt-2 rounded-[3px] border border-rose-300 bg-rose-50 px-2 py-1 text-[11.5px] text-rose-800">
              <span className="font-semibold">Out of range:</span> {preview.join(" · ")}. File the values, then report them.
            </div>
          )}
          <p className="mt-1.5 text-[10.5px] text-slate-500">Type each value and press Enter. Training flag ranges for adults; your facility&apos;s policy decides when to report.</p>
        </Panel>

        <Panel title="Flowsheet" bodyClass="p-0">
          {rows.length === 0 ? (
            <Empty>No vital signs filed yet.</Empty>
          ) : (
            <Table head={["Time", "BP", "Pulse", "Resp", "Temp", "SpO2", "Pain", "Wt", "By", "Flags"]} dense>
              {rows
                .slice()
                .reverse()
                .map((r) => (
                  <tr key={r.id} className="border-t border-slate-200">
                    <Td className="whitespace-nowrap">{r.at}</Td>
                    {(["bp", "pulse", "resp", "temp", "spo2", "pain", "weight"] as EhrVitalKey[]).map((k) => (
                      <Td key={k} mono className={cellFlag(k, r.flags) ? "font-bold text-rose-700" : ""}>
                        {r[k] ?? ""}
                      </Td>
                    ))}
                    <Td className="text-[11px] text-slate-500">{r.by}</Td>
                    <Td>{r.flags?.length ? <Badge tone="red">{r.flags.join(", ")}</Badge> : <Badge tone="green">None</Badge>}</Td>
                  </tr>
                ))}
            </Table>
          )}
        </Panel>
      </div>

      <div className="flex min-w-0 flex-col gap-2">
        <Panel
          title="Allergies"
          right={
            <>
              <Btn small icon="plus" onClick={() => openForm("ehr.allergy.add", { patient: p.id })}>
                Add…
              </Btn>
              <Btn small icon="check" onClick={() => cmd("ehr.allergy.review", p.id)}>
                Mark reviewed
              </Btn>
            </>
          }
        >
          {allergies.length === 0 ? (
            <span className="text-[12px] text-slate-500">No known allergies on file.</span>
          ) : (
            <ul className="space-y-0.5 text-[12px]">
              {allergies.map((a, i) => (
                <li key={i}>
                  <span className="font-semibold text-rose-700">{a.substance}</span>
                  {a.reaction ? ` · ${a.reaction}` : ""}
                  {a.severity ? ` · ${a.severity}` : ""}
                </li>
              ))}
            </ul>
          )}
          <p className="mt-1 text-[10.5px] text-slate-500">{p.allergiesReviewed ? `Reviewed with the patient ${p.allergiesReviewed}` : "Not yet reviewed this visit."}</p>
        </Panel>

        <Panel
          title="Intake and output (this shift)"
          right={
            <Btn small icon="plus" onClick={() => openForm("ehr.io.add", { patient: p.id })}>
              Record…
            </Btn>
          }
          bodyClass="p-0"
        >
          {io.length === 0 ? (
            <Empty>Nothing recorded this shift.</Empty>
          ) : (
            <Table head={["Time", "Type", "mL"]} dense>
              {io.map((r) => (
                <tr key={r.id} className="border-t border-slate-200">
                  <Td className="whitespace-nowrap">{r.at}</Td>
                  <Td>
                    <span className={r.kind === "Intake" ? "text-sky-800" : "text-amber-800"}>{r.kind}</span> · {r.type}
                  </Td>
                  <Td mono className="text-right">
                    {r.ml}
                  </Td>
                </tr>
              ))}
            </Table>
          )}
          <div className="flex justify-between border-t border-slate-200 px-2 py-1 text-[11.5px]">
            <span>
              In <b>{totals.intake}</b> mL
            </span>
            <span>
              Out <b>{totals.output}</b> mL
            </span>
            <span>
              Balance <b>{totals.intake - totals.output > 0 ? "+" : ""}{totals.intake - totals.output}</b> mL
            </span>
          </div>
        </Panel>
      </div>
    </div>
  );
}
