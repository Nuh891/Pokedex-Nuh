export default function PageShell({ children }) {
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-10">
      {children}
    </main>
  );
}