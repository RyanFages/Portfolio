export default function Title({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
      {children}
    </h1>
  );
}