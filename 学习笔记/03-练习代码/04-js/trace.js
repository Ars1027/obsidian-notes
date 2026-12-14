// 改这两个值，保存、刷新，对照每一行的判断。
const keyword = "CSS";
const type = "网页";
const chosen = selectProjects(projects, keyword, type);
document.querySelector("#condition").textContent = "关键词「" + keyword + "」　类别「" + type + "」";
const tableBody = document.querySelector("tbody");

for (const project of projects) {
  const row = tableBody.insertRow();
  row.insertCell().textContent = project.title;
  row.insertCell().textContent = type === "全部" || type === project.type ? "是" : "否";
  row.insertCell().textContent = matches(project, keyword) ? "是" : "否";
  row.insertCell().textContent = chosen.includes(project) ? "✓" : "—";
}
document.querySelector("#count").textContent = "保留 " + chosen.length + " 项";
