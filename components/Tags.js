export default function Tags({ tags }) {
  return (
    <ul className="tags">
      {tags.map((tag, i) => <li key={i} className={i ? undefined : 'status'}>{tag}</li>)}
    </ul>
  );
}
