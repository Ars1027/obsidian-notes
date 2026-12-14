// 12 月 13 日：每个对象是一件虚构作品。先观察一件作品怎样命中关键词。
const projects = [
  { title: "课程表", type: "网页", tags: ["HTML", "CSS"] },
  { title: "盒模型笔记", type: "笔记", tags: ["CSS"] },
  { title: "阅读清单", type: "网页", tags: ["HTML", "JavaScript"] },
  { title: "请求观察记录", type: "笔记", tags: ["HTTP"] }
];

function matches(project, keyword) {
  const word = keyword.trim().toLowerCase();
  if (word === "") return true;
  const text = project.title + " " + project.tags.join(" ");
  return text.toLowerCase().includes(word);
}

// 12 月 14 日：在整组作品里检查类别和关键词，返回新的数组。
function selectProjects(list, keyword, type = "全部") {
  const result = [];
  for (const project of list) {
    const sameType = type === "全部" || project.type === type;
    if (sameType && matches(project, keyword)) {
      result.push(project);
    }
  }
  return result;
}
