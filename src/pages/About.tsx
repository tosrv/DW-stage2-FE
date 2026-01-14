export default function About() {
  return (
    <div className="flex flex-col justify-center items-center h-150 gap-4 mt-10">
      <h1 className="text-4xl font-bold">About Page</h1>
      <h3 className="mb-5 text-2xl font-semibold">Task is Product Catalog</h3>
      <ul className="text-left">
        <li>Setup Tailwind CSS hover dan dark mode.</li>
        <li>Fetching Data API.</li>
        <li>Authentikasi dengan token di local storage.</li>
        <li>Private route halaman products</li>
      </ul>
    </div>
  );
}
