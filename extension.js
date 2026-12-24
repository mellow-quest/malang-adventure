/* 말랑 모험 실리태번 확장: 마법봉 메뉴에 단추를 달고, 누르면 게임을 화면 가득 연다.
   캐릭터·채팅·페르소나·AI 연결은 게임(index.html)이 실리태번 화면에서 직접 읽는다. 실리태번 자료는 고치지 않는다. */
const VER = "2026122406";
const page = new URL("./index.html?v=" + VER, import.meta.url).href;
let box = null;

function open() {
  if (!box) {
    box = document.createElement("div");
    box.id = "malang-rpg";
    box.style.cssText = "position:fixed;left:0;top:0;width:100vw;height:100vh;height:100dvh;z-index:40000;background:#f9faf9"; // 폰의 실리는 바깥 틀 높이가 0이라 화면 크기를 직접 적음
    const f = document.createElement("iframe");
    f.title = "말랑 모험";
    f.src = page;
    f.allow = "screen-wake-lock";
    Object.assign(f.style, { width: "100%", height: "100%", border: "0", display: "block" });
    box.append(f);
    document.documentElement.append(box); // 실리의 화면 효과(확대·흐림)에 안 걸리게 body 밖에 둠
  } else {
    box.style.display = "block";
    box.firstChild.contentWindow?.malangShow?.();
  }
  box.firstChild.focus();
}
document.addEventListener("malang-rpg-close", () => { if (box) box.style.display = "none"; }); // 숨기기만 해서 쓰던 글이 이어짐

function addButton() {
  const menu = document.getElementById("extensionsMenu");
  if (!menu) return false;
  if (document.getElementById("malang-rpg-open")) return true;
  const b = document.createElement("div");
  b.id = "malang-rpg-open";
  b.className = "list-group-item flex-container flexGap5 interactable";
  b.tabIndex = 0;
  b.title = "지금 캐릭터와 모험 떠나기";
  const i = document.createElement("div");
  i.className = "fa-solid fa-dice-d20 extensionsMenuExtensionButton";
  const t = document.createElement("span");
  t.textContent = "말랑 모험";
  b.append(i, t);
  b.addEventListener("click", open);
  menu.append(b);
  return true;
}
if (!addButton()) { const w = setInterval(() => { if (addButton()) clearInterval(w); }, 500); }
