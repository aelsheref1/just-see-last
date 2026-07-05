"use client";

import { useState } from "react";

type Props = {
  onSubmit: (data: any) => Promise<void>;
};

export default function PrescriptionForm({
  onSubmit,
}: Props) {
  const [mode, setMode] = useState<"upload" | "manual">("upload");

  const [file, setFile] = useState<File | null>(null);

  const [form, setForm] = useState({
    od_sph: "",
    od_cyl: "",
    od_axis: "",
    od_add: "",

    os_sph: "",
    os_cyl: "",
    os_axis: "",
    os_add: "",

    pd: "",

    prism: "",
    base_direction: "",

    notes: "",
  });

  async function submit() {
    await onSubmit({
      mode,
      file,
      ...form,
    });
  }

  return (
    <div className="rounded-3xl bg-white p-6 shadow">

      <h2 className="mb-6 text-3xl font-bold">
        Prescription
      </h2>

      <div className="mb-6 flex gap-3">

        <button
          type="button"
          onClick={() => setMode("upload")}
          className={`rounded-full px-5 py-3 ${
            mode === "upload"
              ? "bg-[#264653] text-white"
              : "border"
          }`}
        >
          Upload Prescription
        </button>

        <button
          type="button"
          onClick={() => setMode("manual")}
          className={`rounded-full px-5 py-3 ${
            mode === "manual"
              ? "bg-[#264653] text-white"
              : "border"
          }`}
        >
          Enter Prescription
        </button>
      </div>{mode === "upload" ? (

        <input
          type="file"
          accept=".jpg,.jpeg,.png,.pdf"
          onChange={(e) =>
            setFile(e.target.files?.[0] || null)
          }
          className="w-full rounded-xl border p-4"
        />

      ) : (

        <div className="space-y-6">

          <table className="w-full border">

            <thead>

              <tr className="border-b bg-gray-100">

                <th className="p-3">Eye</th>
                <th className="p-3">SPH</th>
                <th className="p-3">CYL</th>
                <th className="p-3">AXIS</th>
                <th className="p-3">ADD</th>

              </tr>

            </thead>
<tbody>
           <tr className="border-b">
             <td className="p-3 font-bold">OD</td>
           
             <td>
               <input
                 className="w-full p-2"
                 value={form.od_sph}
                 onChange={(e) =>
                   setForm({
                     ...form,
                     od_sph: e.target.value,
                   })
                 }
               />
             </td>
           
             <td>
               <input
                 className="w-full p-2"
                 value={form.od_cyl}
                 onChange={(e) =>
                   setForm({
                     ...form,
                     od_cyl: e.target.value,
                   })
                 }
               />
             </td>
           
             <td>
               <input
                 className="w-full p-2"
                 value={form.od_axis}
                 onChange={(e) =>
                   setForm({
                     ...form,
                     od_axis: e.target.value,
                   })
                 }
               />
             </td>
           
             <td>
               <input
                 className="w-full p-2"
                 value={form.od_add}
                 onChange={(e) =>
                   setForm({
                     ...form,
                     od_add: e.target.value,
                   })
                 }
               />
             </td>
           </tr>
           
           <tr>
             <td className="p-3 font-bold">OS</td>
           
             <td>
               <input
                 className="w-full p-2"
                 value={form.os_sph}
                 onChange={(e) =>
                   setForm({
                     ...form,
                     os_sph: e.target.value,
                   })
                 }
               />
             </td>
           
             <td>
               <input
                 className="w-full p-2"
                 value={form.os_cyl}
                 onChange={(e) =>
                   setForm({
                     ...form,
                     os_cyl: e.target.value,
                   })
                 }
               />
             </td>
           
             <td>
               <input
                 className="w-full p-2"
                 value={form.os_axis}
                 onChange={(e) =>
                   setForm({
                     ...form,
                     os_axis: e.target.value,
                   })
                 }
               />
             </td>
           
             <td>
               <input
                 className="w-full p-2"
                 value={form.os_add}
                 onChange={(e) =>
                   setForm({
                     ...form,
                     os_add: e.target.value,
                   })
                 }
               />
             </td>
           </tr>
           
           </tbody>
           
                
                </table>
                
                <input
                  placeholder="PD"
                  value={form.pd}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      pd: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border p-3"
                />
                
                <input
                  placeholder="Prism"
                  value={form.prism}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      prism: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border p-3"
                />
                
                <input
                  placeholder="Base Direction"
                  value={form.base_direction}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      base_direction: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border p-3"
                />
                
                <textarea
                  rows={4}
                  placeholder="Notes"
                  value={form.notes}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      notes: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border p-3"
                />
                
                </div>
                
                )}
                
                <button
                  onClick={submit}
                  className="mt-6 w-full rounded-full bg-[#264653] py-4 font-bold text-white"
                >
                  Continue
                </button>
                
                </div>
                );
                }
