const search = document.querySelector("search");
if (search) {
  const query = search.querySelector("input");
  const garden = search.querySelector("#garden");
  const domain = search.querySelector("#domain");
  const articles = [...document.querySelectorAll("article")];
  function filter() {
    const terms = query.value.toLowerCase().trim().split(/\s+/);
    let count = 0;
    for (const article of articles) {
      const { garden: source, domain: subjects, topic } = article.dataset;
      const content = [article.querySelector("h3").textContent, source, subjects, topic]
        .join(" ")
        .toLowerCase()
        .replaceAll("-", " ");
      article.hidden = Boolean(
        (garden.value && garden.value !== source) ||
          (domain.value && !subjects.split(" ").includes(domain.value)) ||
          !terms.every((term) => content.includes(term)),
      );
      if (!article.hidden) count++;
    }
    document.querySelector('[role="status"]').textContent = count
      ? `${count} ${count === 1 ? "note" : "notes"}`
      : "No matching notes. Try clearing the filters.";
  }
  search.addEventListener("input", filter);
  search.querySelector("button").addEventListener("click", () => {
    query.value = garden.value = domain.value = "";
    filter();
    query.focus();
  });
  filter();
  search.hidden = false;
}
