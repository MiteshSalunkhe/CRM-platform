function Loading({ fullPage = false }) {
  return (
    <div className={fullPage ? "loading full-page-loading" : "loading"}>
      <span className="spinner" />
      <p>Loading...</p>
    </div>
  );
}

export default Loading;
