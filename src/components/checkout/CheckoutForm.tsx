"use client";

type Props = {
  fullName: string;
  setFullName: (v: string) => void;

  email: string;
  setEmail: (v: string) => void;

  phone: string;
  setPhone: (v: string) => void;

  address: string;
  setAddress: (v: string) => void;

  city: string;
  setCity: (v: string) => void;

  notes: string;
  setNotes: (v: string) => void;
};

export default function CheckoutForm(props: Props) {
  return (
    <div className="rounded-3xl bg-white p-8 shadow">

      <h2 className="mb-6 text-2xl font-bold">
        Shipping Details
      </h2>

      <div className="space-y-4">

        <input
          type="text"
          placeholder="Full Name"
          value={props.fullName}
          onChange={(e)=>props.setFullName(e.target.value)}
          className="w-full rounded-xl border p-3"
        />

        <input
          type="email"
          placeholder="Email"
          value={props.email}
          onChange={(e)=>props.setEmail(e.target.value)}
          className="w-full rounded-xl border p-3"
        />

        <input
          type="tel"
          placeholder="Phone"
          value={props.phone}
          onChange={(e)=>props.setPhone(e.target.value)}
          className="w-full rounded-xl border p-3"
        />

        <input
          type="text"
          placeholder="Address"
          value={props.address}
          onChange={(e)=>props.setAddress(e.target.value)}
          className="w-full rounded-xl border p-3"
        />

        <input
          type="text"
          placeholder="City"
          value={props.city}
          onChange={(e)=>props.setCity(e.target.value)}
          className="w-full rounded-xl border p-3"
        />

        <textarea
          rows={4}
          placeholder="Notes"
          value={props.notes}
          onChange={(e)=>props.setNotes(e.target.value)}
          className="w-full rounded-xl border p-3"
        />

      </div>

    </div>
  );
}
