export default function Home() {
  const name = process.env.NEXT_PUBLIC_STUDENT_NAME;
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <main className="flex flex-col items-center justify-center p-10 text-center gap-4">
        <h1 className="text-4xl font-bold tracking-tight">
          {name || "Hasan Zahid"}
        </h1>
        <p className="text-xl font-medium text-gray-600 dark:text-gray-400">
          Enrollment: 01-131232-028
        </p>
      </main>
    </div>
  );
}
