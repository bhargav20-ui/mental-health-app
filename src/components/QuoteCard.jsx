export default function QuoteCard({ author, quote }) {
  return (
    <div className="bg-blue-100 p-4 m-4 rounded-lg shadow-md">
      <p className="italic">“{quote}”</p>
      <p className="text-right font-semibold mt-2">– {author}</p>
    </div>
  );
}
