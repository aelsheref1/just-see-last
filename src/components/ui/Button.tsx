type ButtonProps = {
  children: React.ReactNode;
};

export default function Button({ children }: ButtonProps) {
  return (
    <button className="rounded-full bg-[#2A4C51] px-8 py-4 text-white transition hover:scale-105">
      {children}
    </button>
  );
}
