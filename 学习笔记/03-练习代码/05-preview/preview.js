const form = document.querySelector("form");
const nickname = document.querySelector("#nickname");
const topic = document.querySelector("#topic");
const output = document.querySelector("#output");
const hint = output.textContent;

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const who = nickname.value.trim();
  const what = topic.value.trim();

  if (who === "" || what === "") {
    output.textContent = "请填写有效内容，不能只输入空格。";
    return;
  }
  output.textContent = "你好，我是" + who + "，最近在学" + what + "。";
});

form.addEventListener("reset", () => {
  output.textContent = hint;
});
