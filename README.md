<p align="center">
  <a href="https://jihooni97.github.io/"><img src="images/preview.png" alt="Small Hours. Mac에서 쓰는 작은 앱을 만들어요. DotCrew, Tiny Loops" width="100%"></a>
</p>
<p align="center">
  <strong>Jihooni97이 만드는 작은 앱을 한곳에 모았어요</strong><br>
  Small Hours는 앱을 소개하고 각 앱의 페이지로 안내하는 사이트예요.
</p>
<p align="center">
  <a href="https://jihooni97.github.io/"><b>사이트 열기 ↗</b></a> &nbsp;·&nbsp; <b>한국어</b> · <a href="README.en.md">English</a> &nbsp;·&nbsp; <a href="#앱-추가하기">앱 추가하기</a>
</p>

## 모아둔 앱

<table>
<tr>
<td align="center" width="50%">
  <a href="https://jihooni97.github.io/DotCrew/"><img src="https://raw.githubusercontent.com/Jihooni97/DotCrew/main/docs/images/banner.png" alt="DotCrew" width="400"></a><br>
  <strong>DotCrew</strong><br>
  <sub>Claude Code와 Codex가 뭘 하는지, 언제 내 차례인지 메뉴 막대에서 알려줘요.</sub><br>
  <sub>Apple 칩 Mac, Windows 시험판</sub><br><br>
  <a href="https://jihooni97.github.io/DotCrew/"><strong>보러 가기 ↗</strong></a> · <a href="https://github.com/Jihooni97/DotCrew">소스</a>
</td>
<td align="center" width="50%">
  <a href="https://jihooni97.github.io/Tiny-Loops/"><img src="https://raw.githubusercontent.com/Jihooni97/Tiny-Loops/main/.github/banner.png" alt="Tiny Loops" width="400"></a><br>
  <strong>Tiny Loops</strong><br>
  <sub>메뉴 막대에서 움직이는 작은 픽셀 그림들. RunCat Neo용 비공식 러너 모음이에요.</sub><br>
  <sub>RunCat Neo를 설치한 Mac</sub><br><br>
  <a href="https://jihooni97.github.io/Tiny-Loops/"><strong>보러 가기 ↗</strong></a> · <a href="https://github.com/Jihooni97/Tiny-Loops">소스</a>
</td>
</tr>
</table>

## 어떻게 만들었나요

HTML, CSS, JavaScript만 썼어요. 빌드 과정도, 방문자 추적도 없고, 다른 사이트에서 불러오는 것도 없어요.

| 파일 | 하는 일 |
|---|---|
| `apps.js` | 사이트에 보이는 앱 목록 |
| `index.html`, `style.css` | 페이지의 뼈대와 모양 |
| `page.js` | 한국어와 영어 전환, 움직이는 그림 |
| `icons/`, `images/` | 앱 아이콘과 그림 |

## 앱 추가하기

1. 정사각형 아이콘을 `icons/`에 넣으세요.
2. `apps.js`에서 앱 하나의 블록을 복사해 내용을 바꾸세요. 각 줄의 뜻은 파일 맨 위에 적혀 있어요.

앱이 네 개를 넘으면 아이콘이 저절로 작아져요.

<details>
<summary>내 컴퓨터에서 미리 보기</summary>

아래 명령을 실행하고 http://localhost:4197/ 을 여세요.

```bash
python3 -m http.server 4197 --bind 127.0.0.1
```

</details>

---

DotCrew는 Anthropic, OpenAI와 관계없는 앱이고, Tiny Loops는 RunCat Neo 개발팀과 제휴하지 않은 독립 프로젝트예요.
