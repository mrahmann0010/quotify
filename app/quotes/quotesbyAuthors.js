function quotesbyAuthors() {
  return (
    <section>
      <div className="">Section Title and subtitle</div>
      {/* Here goes the list of authors */}
      <div className="flex flex-col gap-2"></div>
    </section>
  );
}

export default quotesbyAuthors;

const authorSec = () => {
  return (
    <div className="flex gap-1">
      {/* Each author Item */}
      <h2>Author Name</h2>
      <p>Quotes Count</p>
    </div>
  );
};
