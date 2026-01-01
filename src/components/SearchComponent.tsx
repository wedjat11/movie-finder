export default function SearchComponent({ submit }: { submit: any }) {
  return (
    <div>
      <h1>Search</h1>
      <form onSubmit={submit}>
        <input type="text" name="query" placeholder="Search..." />
        <button type="submit">Search</button>
      </form>
    </div>
  );
}
