const form = document.querySelector("form");
const body = document.querySelector("tbody");
const message = document.querySelector("#status");
const responseText = document.querySelector("#response");
const button = form.querySelector("button");

async function search() {
  const name = document.querySelector("#name").value.trim();
  const url = "/api/employees?" + new URLSearchParams({ name });
  document.querySelector("#request").textContent = "GET " + url;
  button.disabled = true;
  message.textContent = "正在查询…";
  body.replaceChildren();
  responseText.textContent = "";
  try {
    if (location.protocol === "file:") {
      throw new Error("请先运行 python server.py，再访问 http://127.0.0.1:8123/");
    }
    const response = await fetch(url);
    if (!response.ok) throw new Error("HTTP " + response.status);
    const data = await response.json();
    responseText.textContent = JSON.stringify(data, null, 2);
    for (const employee of data.items) {
      const row = body.insertRow();
      row.insertCell().textContent = employee.id;
      row.insertCell().textContent = employee.name;
      row.insertCell().textContent = employee.department;
    }
    message.textContent = "HTTP " + response.status + "　·　" +
      (data.items.length ? "找到 " + data.items.length + " 位员工" : "没有匹配的员工");
  } catch (error) {
    message.textContent = "查询失败，检查本地服务。" + error.message;
  } finally {
    button.disabled = false;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!button.disabled) search();
});
search();
