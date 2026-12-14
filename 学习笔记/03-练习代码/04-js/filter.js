const form = document.querySelector("form");
const results = document.querySelector("#results");
const count = document.querySelector("#count");

function render(list) {
  results.replaceChildren();
  count.textContent = list.length
    ? "找到 " + list.length + " 项作品"
    : "没有匹配的作品，试试其他关键词或重置条件。";

  for (const project of list) {
    const item = document.createElement("li");
    const title = document.createElement("strong");
    const detail = document.createElement("span");
    title.textContent = project.title;
    detail.textContent = project.type + "　/　" + project.tags.join(" · ");
    item.append(title, detail);
    results.append(item);
  }
}

function update() {
  const keyword = form.elements.namedItem("q").value;
  const type = form.elements.namedItem("type").value;
  const chosen = selectProjects(projects, keyword, type);
  render(chosen);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  update();
});

document.querySelector("#clear").addEventListener("click", () => {
  form.reset();
  update();
  form.elements.namedItem("q").focus();
});

update();
