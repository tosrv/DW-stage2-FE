export default function About() {
  return (
    <div className="flex flex-col justify-center items-center h-150 gap-4 mt-10">
      <h1 className="text-4xl font-bold">About Page</h1>
      <h3 className="mb-5 text-2xl font-semibold">Task is Multi Page Blog</h3>
      <ul className="text-left">
        <li >Setup React Router.</li>
        <li>Setup Tailwind CSS & ShadCN UI.</li>
        <li>Setup Multi Page Blog.</li>
      </ul>
    </div>
  );
}
