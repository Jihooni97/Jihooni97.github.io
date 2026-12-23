// The apps on the page, in this order. To add one, copy a block and change it.
//
// name    the name of the app
// status  'ready' (with a link) or 'soon' (without one)
// page    where the button goes; leave it out for 'soon'
// icon    a square picture in icons/, SVG or PNG (512 x 512 is plenty)
// frames  only for a moving pixel icon: how many square frames stand side by side in the file
// colors  [shadow under the icon, button when pointed at, its text]
// text    one or two sentences about what the app does
// device  what it runs on
// trial   optional link to a test version for another system: its page, link text and state
// note    optional small print at the bottom of the page
const APPS = [
  {
    name: 'DotCrew',
    status: 'ready',
    page: 'https://jihooni97.github.io/DotCrew/',
    icon: 'icons/dotcrew.png',
    frames: 12,
    colors: ['#54304a', '#ffd48a', '#2a1408'],
    text: {
      ko: 'Claude Code와 Codex가 뭘 하는지, 언제 내 차례인지 메뉴 막대에서 알려줘요. 무료이고 소스도 공개돼 있어요.',
      en: 'Shows in the menu bar what Claude Code and Codex are doing, and when it is your turn. Free and open source.',
    },
    device: { ko: 'Apple 칩 Mac', en: 'Macs with an Apple chip' },
    trial: {
      page: 'https://github.com/Jihooni97/DotCrew/releases/tag/v0.1.0-windows-trial',
      text: { ko: 'Windows 시험판', en: 'Windows trial' },
      state: { ko: '실제 PC에서는 아직 확인 전', en: 'not yet tested on real PCs' },
    },
    note: { ko: 'DotCrew는 Anthropic, OpenAI와 관계없는 앱이에요.', en: 'DotCrew is not affiliated with Anthropic or OpenAI.' },
  },
  {
    name: 'Tiny Loops',
    status: 'ready',
    page: 'https://jihooni97.github.io/Tiny-Loops/',
    icon: 'icons/tiny-loops.png',
    frames: 24,
    colors: ['#1c2a5a', '#68f5d2', '#0c1f2d'],
    text: {
      ko: '메뉴 막대에서 움직이는 작은 픽셀 그림들. RunCat Neo용 비공식 러너 모음이에요.',
      en: 'Little pixel animations for the menu bar. Unofficial runners for RunCat Neo.',
    },
    device: { ko: 'RunCat Neo를 설치한 Mac', en: 'Macs with RunCat Neo' },
    note: { ko: 'Tiny Loops는 RunCat Neo 개발팀과 제휴하지 않은 독립 프로젝트예요.', en: 'Tiny Loops is an independent project, not affiliated with the RunCat Neo team.' },
  },
  {
    name: 'ROLLY',
    status: 'soon',
    icon: 'icons/rolly.svg',
    colors: ['#171414', '#ff9a80', '#2b1511'],
    text: {
      ko: '게임 전에 덱을 짜고, 게임하는 동안 옆에 띄워 두는 TFT 보조 앱이에요.',
      en: 'Plan your TFT deck before a game and keep it in view while you play.',
    },
    device: { ko: 'Mac에서 개발 중', en: 'In development on the Mac' },
    note: { ko: 'ROLLY는 Riot Games가 보증하는 앱이 아니에요.', en: 'ROLLY is not endorsed by Riot Games.' },
  },
];
