(() => {
  const ENGLISH = Object.freeze({
    "번역 엔진": "Translation engine",
    "자동 (macOS: Apple 번역 / 그 외: Amazon Bedrock)":
      "Automatic (Apple Translation on macOS, Amazon Bedrock elsewhere)",
    "Apple 번역 (macOS)": "Apple Translation (macOS)",
    "Bergamot (기기 안 번역)": "Bergamot (on-device)",
    "Claude Code (macOS)": "Claude Code (macOS)",
    "Codex CLI (macOS)": "Codex CLI (macOS)",
    "Kiro CLI (macOS)": "Kiro CLI (macOS)",
    "Apple 번역은 macOS 15 이상과 네이티브 헬퍼가 필요합니다. Bergamot은 macOS와 Windows에서 고를 수 있고, 모델은 첫 사용 때 내려받아 이 브라우저에 저장합니다. Claude Code·Codex·Kiro CLI는 macOS 헬퍼가 해당 CLI를 호출합니다. 로컬 엔진은 번역 스타일을 적용하지 않습니다.":
      "Apple Translation needs macOS 15 or later and the native helper. You can choose Bergamot on macOS and Windows; its models are downloaded on first use and stored in this browser. Claude Code, Codex CLI, and Kiro CLI are invoked through the macOS helper. Local engines do not apply the translation style setting.",
    "AI CLI 번역 엔진": "AI CLI translation engine",
    "macOS 헬퍼가 선택한 CLI를 비대화형으로 호출합니다. 번역할 텍스트가 해당 CLI 서비스로 전송되며 사용량이나 비용이 발생할 수 있습니다. 도구 실행은 비활성화하지만, 각 CLI에 로그인돼 있어야 합니다.":
      "The macOS helper invokes the selected CLI non-interactively. Text to translate is sent to that CLI service and usage or charges may apply. Tool execution is disabled, but each CLI must be signed in.",
    "실행 파일 경로 (선택)": "Executable path (optional)",
    "비워 두면 자동으로 찾습니다": "Leave empty to find it automatically",
    "CLI 상태 확인": "Check CLI status",
    "Apple 번역은 macOS 15 이상과 네이티브 헬퍼가 필요합니다. Bergamot은 macOS와 Windows에서 고를 수 있고, 모델은 첫 사용 때 내려받아 이 브라우저에 저장합니다. 로컬 엔진은 번역 스타일을 적용하지 않습니다.":
      "Apple Translation needs macOS 15 or later and the native helper. You can choose Bergamot on macOS and Windows; its models are downloaded on first use and stored in this browser. Local engines do not apply the translation style setting.",
    "macOS 번역 헬퍼": "macOS translation helper",
    "Apple 번역은 페이지 내용을 외부로 보내지 않습니다. 헬퍼 설치: native/macos/install.sh":
      "Apple Translation does not send page content off the device. Helper setup: native/macos/install.sh",
    "헬퍼 상태 확인": "Check helper status",
    "Bergamot 언어 모델": "Bergamot language model",
    "모델은 Mozilla의 공개 모델 저장소에서 내려받습니다. 언어 쌍에 따라 수십~수백 MB이며, 내려받은 뒤에는 번역 내용이 기기 밖으로 나가지 않습니다. 자동 감지 모드에서는 첫 번역 때 필요한 모델을 받습니다.":
      "Models come from Mozilla's public model repository. A language pair can be tens to hundreds of MB. After the download, translated content does not leave the device. In automatic detection mode the needed model is downloaded on the first translation.",
    "모델 내려받기": "Download model",
    "미리 받으려면 원문 언어를 선택하세요. 자동 감지 모드에서는 첫 번역 때 받습니다.":
      "Choose a source language to download in advance. In automatic detection mode the model is downloaded on the first translation.",
    "로컬 엔진은 번역 스타일을 적용하지 않습니다.":
      "Local engines do not apply the translation style setting.",
    "macOS 번역 헬퍼를 설치해 주세요.": "Install the macOS translation helper.",
    "macOS 번역 헬퍼를 설치해 주세요. 설정에서 설치 방법을 볼 수 있습니다.":
      "Install the macOS translation helper. Setup instructions are in the settings page.",
    "Bergamot 모델 다운로드 권한이 필요합니다.":
      "Permission to download Bergamot models is required.",
    "Bergamot 모델 다운로드 권한이 필요합니다. 설정에서 허용해 주세요.":
      "Permission to download Bergamot models is required. Allow it in the settings page.",
    "Bergamot 모델을 내려받으려면 모델 저장소 접근 권한이 필요합니다.":
      "Downloading Bergamot models requires access to the model repository.",
    "Bergamot 모델 저장소 접근 권한이 필요합니다.":
      "Access to the Bergamot model repository is required.",
    "모델을 내려받는 중…": "Downloading model…",
    "준비 완료": "Ready",
    "macOS 번역 헬퍼가 정상적으로 응답합니다.":
      "The macOS translation helper responded successfully.",
    "Bergamot 엔진을 사용할 수 있습니다.": "The Bergamot engine is available.",
    "Apple 번역은 macOS에서만 사용할 수 있습니다.":
      "Apple Translation is available only on macOS.",
    "Bergamot은 macOS와 Windows에서 사용할 수 있습니다.":
      "Bergamot is available on macOS and Windows.",
    "원문 언어를 자동으로 감지하지 못했습니다. 원문 언어를 직접 선택해 주세요.":
      "The source language could not be detected. Choose the source language manually.",
    "macOS 번역 헬퍼를 찾을 수 없습니다. native/macos/install.sh를 실행해 주세요.":
      "The macOS translation helper was not found. Run native/macos/install.sh.",
    "macOS 번역 헬퍼 응답이 없습니다.": "The macOS translation helper did not respond.",
    "Bergamot 응답이 없습니다. 모델 다운로드를 확인해 주세요.":
      "Bergamot did not respond. Check the model download.",
    "이 브라우저에서는 Bergamot을 사용할 수 없습니다.":
      "Bergamot is not available in this browser.",
    "원문 언어를 자동으로 감지하는 동안에는 모델을 미리 받을 수 없습니다. 원문 언어를 선택해 주세요.":
      "Models cannot be downloaded in advance while the source language is automatic. Choose a source language.",
    "선택한 언어 조합을 이 엔진에서 사용할 수 없습니다.":
      "This engine does not support the selected language pair.",
    "macOS에서 지원하지 않는 언어 조합입니다.":
      "This language pair is not supported on macOS.",
    "macOS에 해당 번역 언어가 설치되어 있지 않습니다. 시스템 설정에서 번역 언어를 내려받은 뒤 다시 시도해 주세요.":
      "That translation language is not installed on macOS. Download it in System Settings and try again.",
    "설정을 저장했습니다. Apple 번역을 사용합니다.":
      "Settings saved. Using Apple Translation.",
    "설정을 저장했습니다. Bergamot을 사용합니다.":
      "Settings saved. Using Bergamot.",
    "설정을 저장했습니다. AI CLI 엔진을 사용합니다.":
      "Settings saved. Using the AI CLI engine.",
    "CLI 엔진을 사용할 수 있습니다.": "The CLI engine is available.",
    "CLI 상태를 확인할 수 없습니다.": "Could not check the CLI status.",
    "CLI를 찾을 수 없습니다.": "Could not find the CLI.",
    "Claude Code 실행 파일을 찾을 수 없습니다. 설정에서 경로를 확인해 주세요.":
      "Could not find the Claude Code executable. Check its path in settings.",
    "Codex CLI 실행 파일을 찾을 수 없습니다. 설정에서 경로를 확인해 주세요.":
      "Could not find the Codex CLI executable. Check its path in settings.",
    "Kiro CLI 실행 파일을 찾을 수 없습니다. 설정에서 경로를 확인해 주세요.":
      "Could not find the Kiro CLI executable. Check its path in settings.",
    "CLI 확인": "Check CLI",
    "Amazon Bedrock을 선택하면 번역할 웹사이트 콘텐츠는 사용자가 선택한 AWS 리전의 Amazon Bedrock으로 HTTPS 전송되며, 실패 시 다음 선택 리전으로 다시 전송될 수 있습니다. Apple 번역과 Bergamot을 선택하면 번역은 이 기기 안에서 처리합니다. Claude Code·Codex·Kiro CLI를 선택하면 번역 텍스트가 macOS 헬퍼를 통해 해당 CLI로 전달되고 각 CLI 서비스로 전송됩니다.":
      "With Amazon Bedrock, website content selected for translation is sent over HTTPS to Amazon Bedrock in your selected AWS regions, and may be retried in the next selected region on failure. With Apple Translation or Bergamot, translation is handled on this device. With Claude Code, Codex CLI, or Kiro CLI, the text goes through the macOS helper to that CLI and is sent to its service.",
    "Apple 번역은 VertaPane의 macOS 네이티브 헬퍼로 처리하고, Bergamot은 브라우저에 내려받은 언어 모델로 처리합니다. 두 엔진의 번역 요청에는 페이지 내용을 개발자 서버나 외부 번역 서비스로 보내지 않습니다. Bergamot 모델을 내려받을 때는 Mozilla 모델 저장소에만 접속합니다. CLI 엔진은 해당 CLI의 계정·요금·데이터 처리 정책이 적용됩니다.":
      "Apple Translation runs through VertaPane's macOS native helper, and Bergamot runs on the language model downloaded into the browser. Neither engine sends page content to a developer server or an outside translation service. Downloading a Bergamot model contacts only Mozilla's model repository. CLI engines are subject to the account, pricing, and data policies of their respective CLI services.",
    "VertaPane은 별도의 개발자 서버를 운영하지 않습니다. Amazon Bedrock을 선택하면 실제 번역 요청은 사용자의 브라우저에서 사용자가 선택한 AWS 리전의 Amazon Bedrock 엔드포인트로 직접 전송됩니다. 여러 리전을 선택한 경우 요청 실패 시 다음 선택 리전으로 다시 전송될 수 있습니다. Apple 번역과 Bergamot은 이 기기 안에서 처리하고, Claude Code·Codex·Kiro CLI는 각 CLI 서비스로 전송합니다.":
      "VertaPane does not operate a separate developer server. With Amazon Bedrock, translation requests go directly from your browser to the Amazon Bedrock endpoint in the AWS region you selected, and may be retried in the next selected region on failure. Apple Translation and Bergamot are handled on this device; Claude Code, Codex CLI, and Kiro CLI send text to their respective services.",
    "사용자가 번역을 실행한 선택 문장, 현재 화면 또는 페이지의 표시 텍스트를 처리합니다. 사용자가 자동 번역 기능을 켠 경우 새로 표시되는 텍스트도 번역 요청에 포함될 수 있습니다. Amazon Bedrock을 선택하면 이 텍스트가 AWS로 전송되고, Apple 번역과 Bergamot을 선택하면 이 기기 안에서만 처리합니다. Claude Code·Codex·Kiro CLI를 선택하면 이 텍스트가 macOS 헬퍼를 통해 해당 CLI로 전달되고 각 CLI 서비스로 전송됩니다.":
      "Processes the selected sentence, visible content, or displayed page text you choose to translate. If automatic translation is on, newly displayed text can also be included. With Amazon Bedrock this text is sent to AWS; with Apple Translation or Bergamot it is handled only on this device. With Claude Code, Codex CLI, or Kiro CLI, it goes through the macOS helper to that CLI and is sent to its service.",
    "사용자가 Amazon Bedrock으로 실제 번역을 실행하면 번역할 텍스트, 목표 언어, 원문 언어 설정과 문체 설정이 사용자가 선택한 AWS 리전의 Amazon Bedrock으로 HTTPS 전송됩니다. 여러 리전을 선택하면 오류 발생 시 다음 리전으로 동일한 번역 요청을 다시 보낼 수 있습니다. 인증을 위해 사용자가 입력한 API 키가 해당 요청의 Authorization 헤더에 사용됩니다.":
      "When you translate with Amazon Bedrock, the text, target language, source-language setting, and style setting are sent over HTTPS to Amazon Bedrock in your selected AWS regions. With multiple regions selected, the same request may be retried in the next region after an error. The API key you entered is used in the request Authorization header.",
    "Apple 번역을 선택하면 번역할 텍스트는 같은 Mac의 VertaPane 네이티브 헬퍼로 전달되어 Apple의 Translation 프레임워크로 처리합니다. 이 헬퍼는 VertaPane이 설치한 macOS 앱이며, 번역 요청을 외부 서버로 보내지 않습니다. 언어 모델이 설치되어 있지 않으면 macOS가 언어 다운로드를 요청할 수 있습니다.":
      "With Apple Translation, the text goes to VertaPane's native helper on the same Mac and is processed by Apple's Translation framework. The helper is a macOS app installed by VertaPane, and it does not send translation requests to an outside server. If a language model is not installed, macOS may ask to download it.",
    "Bergamot을 선택하면 번역할 텍스트는 확장 프로그램에 포함된 WebAssembly 엔진과 브라우저에 저장된 언어 모델로 처리합니다. 모델을 내려받는 동안에만 Mozilla의 공개 모델 저장소(firefox.settings.services.mozilla.com, firefox-settings-attachments.cdn.mozilla.net)에 접속하며, 이 요청에는 번역할 텍스트를 포함하지 않습니다. 모델을 받은 뒤 번역 내용을 외부로 보내지 않습니다.":
      "With Bergamot, the text is processed by the WebAssembly engine bundled with the extension and the language model stored in the browser. The extension contacts Mozilla's public model repository (firefox.settings.services.mozilla.com, firefox-settings-attachments.cdn.mozilla.net) only while downloading a model, and those requests contain no text to translate. After the model is downloaded, translations are not sent outside.",
    "Claude Code·Codex·Kiro CLI를 선택하면 번역할 텍스트가 macOS 헬퍼를 통해 사용자가 설치·로그인한 CLI로 전달됩니다. 각 CLI는 자체 인증과 네트워크 연결을 사용하며, 텍스트 처리는 Anthropic, OpenAI, Kiro 등 해당 서비스 제공사의 정책과 요금제의 적용을 받습니다. VertaPane은 이 요청을 중계하는 별도 서버를 운영하지 않습니다.":
      "With Claude Code, Codex CLI, or Kiro CLI, the text goes through the macOS helper to the CLI you installed and signed in to. Each CLI uses its own authentication and network connection, and the text is handled under the policies and pricing of Anthropic, OpenAI, Kiro, or the relevant provider. VertaPane does not operate a relay server for these requests.",
    "선택적 모델 저장소 접근: Bergamot을 선택하고 모델을 내려받을 때 Mozilla의 모델 목록과 모델 파일에 접속하기 위해 사용":
      "Optional model repository access: used to reach Mozilla's model list and model files when you choose Bergamot and download a model",
    "네이티브 메시징: Apple 번역을 선택한 경우 같은 Mac의 VertaPane 네이티브 헬퍼와 번역 요청을 주고받고, CLI 엔진을 선택한 경우 헬퍼가 해당 CLI를 실행하기 위해 사용":
      "Native messaging: used to exchange Apple Translation requests with VertaPane's native helper on the same Mac, and to let that helper run the selected CLI engine",
    "오프스크린 문서: Bergamot의 WebAssembly 워커를 실행하기 위해 사용":
      "Offscreen document: used to run Bergamot's WebAssembly worker",
    "Bergamot 모델 다운로드 중": "Downloading Bergamot model",
    "모델 다운로드 완료": "Model download complete",
    "모델을 내려받는 중…": "Downloading model…",
    "네트워크 요청 규칙: Mozilla 모델 CDN이 Chrome 기본 User-Agent를 거부하므로, 모델 파일 요청에만 User-Agent를 VertaPane으로 바꿔 보내기 위해 사용":
      "Network request rule: Mozilla's model CDN rejects Chrome's default User-Agent, so it is changed to VertaPane only for model file requests",
    "Apple 번역은 페이지 내용을 외부로 보내지 않습니다. 헬퍼 설치 파일을 받아 실행한 뒤 상태를 확인하세요.":
      "Apple Translation does not send page content off the device. Download the helper installer, run it, then check the status.",
    "헬퍼 설치 파일 받기": "Download helper installer",
    "페이지와 문맥을 잇는 번역": "Translation that keeps page context",
    "사이드바 열기": "Open side panel",
    "설정": "Settings",
    "설정 열기": "Open settings",
    "Bedrock API 키를 연결하면 번역을 시작할 수 있어요.":
      "Connect a Bedrock API key to start translating.",
    "Bedrock API 키를 먼저 연결해 주세요.": "Connect a Bedrock API key first.",
    "원문": "Source",
    "번역 언어": "Target language",
    "원문 언어": "Source language",
    "언어 자동 감지": "Detect language",
    "한국어": "Korean",
    "영어": "English",
    "일본어": "Japanese",
    "중국어": "Chinese",
    "중국어(간체/번체 자동)": "Chinese (auto-detect script)",
    "중국어(간체)": "Chinese (Simplified)",
    "중국어(번체)": "Chinese (Traditional)",
    "스페인어": "Spanish",
    "프랑스어": "French",
    "독일어": "German",
    "베트남어": "Vietnamese",
    "태국어": "Thai",
    "인도네시아어": "Indonesian",
    "언어 전환": "Swap languages",
    "번역 범위": "Translation scope",
    "현재 화면": "Visible content",
    "전체 페이지": "Entire page",
    "선택 문장": "Selected text",
    "보이는 내용만": "Visible text only",
    "끝까지 탐색하며": "Scan to the end",
    "가장 적은 토큰": "Lowest token use",
    "번역 스타일": "Translation style",
    "자연스럽게": "Natural",
    "정중하고 전문적으로": "Formal and professional",
    "원문에 가깝게": "Close to the original",
    "새 콘텐츠 이어서 번역": "Translate new content",
    "무한 스크롤에 유용해요": "Useful for infinite scrolling",
    "번역 중": "Translating",
    "번역 중…": "Translating…",
    "번역 시작": "Start translation",
    "번역 중지": "Stop translation",
    "중지 중…": "Stopping…",
    "번역 중지 요청됨": "Cancellation requested",
    "번역 중지됨": "Translation stopped",
    "원문 보기": "Show original",
    "원문 복원": "Restore original",
    "번역본 저장": "Save translation",
    "계산 중": "Calculating",
    "동의 후 계산": "Available after consent",
    "선택된 문장 없음": "No text selected",
    "번역할 내용 없음": "Nothing to translate",
    "사용할 수 없는 페이지": "Unavailable on this page",
    "전체 페이지 탐색 및 번역 중": "Scanning and translating the entire page",
    "페이지 번역 중": "Translating page",
    "페이지 끝까지 탐색 중": "Scanning to the end of the page",
    "페이지 탐색 중": "Scanning page",
    "페이지": "Page",
    "번역": "Translate",
    "기록": "History",
    "사이드바 화면": "Side panel view",
    "페이지에서 문장을 선택하거나 직접 입력하세요.":
      "Select text on the page or enter text here.",
    "선택 가져오기": "Get selection",
    "선택 시 자동 번역": "Auto-translate selections",
    "번역 결과": "Translation",
    "모델 대기 중": "Waiting for model",
    "번역 결과가 여기에 표시됩니다.": "The translation will appear here.",
    "되돌리기": "Undo",
    "복사": "Copy",
    "복사됨": "Copied",
    "선택 영역 교체": "Replace selection",
    "선택 문구에 적용": "Apply to selection",
    "페이지 도구": "Page tools",
    "현재 탭": "Current tab",
    "현재 화면 번역": "Translate visible content",
    "전체 페이지 번역": "Translate entire page",
    "이 브라우저에만 저장": "Stored only in this browser",
    "최근 번역 기록": "Recent translation history",
    "전체 삭제": "Clear all",
    "기록 100건 · 사이트 번역본 최근 20건을 이 브라우저에 보관합니다.":
      "Stores up to 100 history items and 20 recent page snapshots in this browser.",
    "아직 저장된 번역이 없습니다": "No saved translations yet",
    "선택 문장과 페이지 번역 기록이 여기에 쌓입니다.":
      "Selection and page translation history will appear here.",
    "설정에서 번역 기록 저장이 꺼져 있습니다.":
      "Translation history is disabled in settings.",
    "기록 삭제": "Delete history item",
    "번역본 저장됨": "Snapshot saved",
    "용량 초과": "Too large",
    "번역본 보관 만료": "Snapshot expired",
    "번역본 없음": "No snapshot",
    "불러오기": "Load",
    "번역본 보기": "View translation",
    "원문 열기": "Open original",
    "선택 번역": "Selection",
    "직접 번역": "Manual",
    "캐시": "Cache",
    "미리보기": "Preview",
    "호출 중": "Requesting",
    "실패": "Failed",
    "번역 적용됨": "Translation applied",
    "현재 탭 연결됨": "Current tab connected",
    "탭 연결 없음": "No tab connected",
    "번역 대기 중": "Ready to translate",
    "미리보기 · Bedrock 요청 없음": "Preview · No Bedrock request",
    "캐시 · 추가 토큰 0": "Cache · 0 additional tokens",
    "VertaPane 번역": "VertaPane translation",
    "제거": "Remove",
    "닫기": "Close",
    "번역 실패": "Translation failed",
    "모델 비교": "Compare models",
    "모델 번역 비교": "Model translation comparison",
    "비교 모델을 동시에 호출하는 중…": "Requesting comparison models in parallel…",
    "호출 실패": "Request failed",
    "이번 요청 최단": "Fastest this time",
    "알 수 없는 오류": "Unknown error",
    "비교 결과가 없습니다. 설정에서 비교 모델을 확인해 주세요.":
      "No comparison results. Check the comparison models in settings.",
    "캐시 사용 · 추가 토큰 0": "Cache hit · 0 additional tokens",
    "한 화면, 두 언어.": "One screen, two languages.",
    "문맥은 그대로.": "Context stays intact.",
    "VertaPane 설정": "VertaPane Settings",
    "VertaPane 사이드바": "VertaPane Side Panel",
    "번역 설정": "Translation settings",
    "Bedrock API 키는 현재 브라우저 세션에만 보관되며 Chrome을 종료하거나 확장 프로그램을 다시 로드하면 삭제됩니다.":
      "Your Bedrock API key is kept only for the current browser session and is removed when Chrome closes or the extension reloads.",
    "Bedrock API 키는 기본적으로 현재 브라우저 세션에만 보관되며, 아래에서 이 기기에 저장하도록 직접 선택할 수 있습니다.":
      "By default your Bedrock API key is kept only for the current browser session. You can choose below to store it on this device instead.",
    "UI 언어": "Interface language",
    "브라우저 언어": "Browser language",
    "데이터 처리 안내 및 동의": "Data processing notice and consent",
    "번역을 요청할 때만 선택한 문장이나 페이지 텍스트를 전송합니다.":
      "Selected text or page content is sent only when you request a translation.",
    "필수 확인": "Required",
    "번역할 웹사이트 콘텐츠는 사용자가 선택한 AWS 리전의 Amazon Bedrock으로 HTTPS 전송되며, 실패 시 다음 선택 리전으로 다시 전송될 수 있습니다.":
      "Website content selected for translation is sent over HTTPS to Amazon Bedrock in your selected AWS regions. If a request fails, it may be retried in the next selected region.",
    "방문 URL·페이지 제목·번역 기록·HTML 번역본은 기록 기능을 켠 경우 이 브라우저에만 저장됩니다.":
      "Visited URLs, page titles, translation history, and HTML snapshots are stored only in this browser when history is enabled.",
    "Bedrock API 키는 세션 저장소에만 보관되며 광고·분석·판매 목적으로 사용하지 않습니다.":
      "The Bedrock API key is kept only in session storage and is not used for advertising, analytics, or sale.",
    "Bedrock API 키는 기본적으로 세션 저장소에만 보관합니다. 이 기기에 저장하도록 직접 선택한 경우에만 디스크에 함께 보관하며, 어느 경우에도 광고·분석·판매 목적으로 사용하지 않습니다.":
      "By default the Bedrock API key is kept only in session storage. It is written to disk only if you explicitly choose to store it on this device, and in either case it is never used for advertising, analytics, or sale.",
    "개인정보 처리방침 전문 보기": "View the full privacy policy",
    "Chrome 웹 스토어 등록 페이지 열기": "Open the Chrome Web Store listing",
    "위 데이터 처리 내용을 이해했으며 번역 요청에 동의합니다.":
      "I understand the data processing described above and consent to translation requests.",
    "동의를 철회하고 저장하면 API 키가 삭제되고 외부 번역 요청이 중지됩니다.":
      "If you withdraw consent and save, the API key is removed and external translation requests stop.",
    "Amazon Bedrock 연결": "Amazon Bedrock connection",
    "Bedrock API 키": "Bedrock API key",
    "브라우저를 다시 열면 다시 입력해야 합니다": "Enter it again after reopening the browser",
    "Bedrock API 키 입력": "Enter your Bedrock API key",
    "보기": "Show",
    "숨기기": "Hide",
    "키는 디스크의 로컬 설정에 저장하지 않고 현재 세션에서만 사용합니다.":
      "The key is not stored in local settings on disk and is used only for this session.",
    "이 기기에 키 저장": "Store the key on this device",
    "브라우저를 다시 열어도 키가 유지됩니다. 확장 프로그램 저장소는 암호화되지 않으므로 이 기기를 사용할 수 있는 사람이나 프로그램이 키를 읽을 수 있습니다. 공용 기기에서는 켜지 마세요.":
      "The key is kept when you reopen the browser. Extension storage is not encrypted, so anyone or anything with access to this device can read it. Do not enable this on a shared device.",
    "이 기기에 키를 저장합니다. 브라우저를 다시 열어도 유지되며 암호화되지 않습니다.":
      "The key is stored on this device. It survives reopening the browser and is not encrypted.",
    "이 기기에 키를 저장하도록 설정했습니다. 저장은 암호화되지 않습니다.":
      "Storing the key on this device is enabled. The stored key is not encrypted.",
    "Amazon Bedrock API 키 발급 방법": "How to create an Amazon Bedrock API key",
    "Bedrock Runtime 상용 리전": "Bedrock Runtime commercial regions",
    "서울": "Seoul",
    "도쿄": "Tokyo",
    "오사카": "Osaka",
    "싱가포르": "Singapore",
    "시드니": "Sydney",
    "뭄바이": "Mumbai",
    "하이데라바드": "Hyderabad",
    "버지니아 북부": "N. Virginia",
    "오하이오": "Ohio",
    "오리건": "Oregon",
    "캐나다 중부": "Canada Central",
    "프랑크푸르트": "Frankfurt",
    "취리히": "Zurich",
    "아일랜드": "Ireland",
    "런던": "London",
    "파리": "Paris",
    "스톡홀름": "Stockholm",
    "밀라노": "Milan",
    "스페인": "Spain",
    "상파울루": "São Paulo",
    "최대 5개까지 선택할 수 있습니다. 위에서 아래 순서로 시도하며, 성공한 리전은 같은 모델의 다음 요청에서 우선 사용합니다. 모델 제공 여부는 리전마다 다를 수 있습니다.":
      "Select up to five regions. They are tried in the order shown, and a successful region is preferred for the next request using the same model. Model availability varies by region.",
    "단기 Bedrock API 키는 생성한 리전에서만 사용할 수 있습니다. 여러 리전 자동 전환에는 해당 리전 권한을 가진 장기 키가 필요합니다.":
      "A short-term Bedrock API key works only in the region where it was created. Multi-region failover requires a long-term key with access to those regions.",
    "페이지 번역 모델": "Page translation model",
    "직접 입력": "Custom model",
    "Bedrock 모델 ID": "Bedrock model ID",
    "일반 페이지 번역에 사용할 모델을 선택하세요.":
      "Choose the model used for regular page translation.",
    "API 키 없이 둘러보기": "Try it without an API key",
    "미리보기 모드": "Preview mode",
    "AWS를 설정하기 전에 화면·선택·기록 기능을 둘러봅니다. API 키도 Bedrock 요청도 쓰지 않으며, 실제 언어 번역 대신 원문을 그대로 사용합니다. 미리보기 여부는 결과 카드와 기록에 표시하고, 저장한 API 키는 지우지 않습니다.":
      "Look around the visible content, selection, and history features before setting up AWS. It uses no API key and makes no Bedrock request, and source text is used unchanged instead of a real translation. The preview state is shown on the result card and in history, and a saved API key is not deleted.",
    "모델 성능 비교": "Model performance comparison",
    "모델 비교 기능 표시": "Show model comparison",
    "선택 번역 결과 버튼과 우클릭 비교 메뉴를 함께 켜거나 끕니다.":
      "Show or hide both the selection result button and context-menu comparison command.",
    "비교할 모델": "Models to compare",
    "권장 3개 선택": "Select 3 recommended",
    "사용자 지정 비교 모델": "Custom comparison models",
    "목록에 없는 모델 ID를 한 줄에 하나씩 입력":
      "Enter one model ID per line for models not listed above",
    "체크한 모델만 비교합니다. 사용자 지정 모델을 포함해 최대 4개까지 선택할 수 있습니다.":
      "Only checked models are compared. You can select up to four models, including custom models.",
    "토큰 사용량": "Token usage",
    "요청당 최대 글자 수": "Maximum characters per request",
    "기본값 3,500자. 긴 페이지는 작은 묶음이 더 안정적입니다.":
      "Default: 3,500 characters. Smaller chunks are more reliable on long pages.",
    "병렬 번역 속도": "Parallel translation speed",
    "안정적 (1)": "Stable (1)",
    "빠름 (5)": "Fast (5)",
    "동시에 처리할 Bedrock 요청 수입니다. 제한 오류가 발생하면 값을 낮추세요.":
      "Number of concurrent Bedrock requests. Lower it if throttling occurs.",
    "페이지 위 버튼": "On-page buttons",
    "문장을 선택하면 빠른 번역 버튼 표시": "Show quick translate button on text selection",
    "선택 직후 작은 번역 버튼을 페이지 위에 띄웁니다.":
      "Displays a small translate button on the page immediately after selection.",
    "페이지 오른쪽에 사이드바 열기 버튼 표시":
      "Show the side panel button on the right edge of the page",
    "모든 페이지 오른쪽 가장자리에 V 번역 버튼을 고정합니다. 꺼 두면 팝업이나 우클릭 메뉴로 사이드바를 엽니다.":
      "Pins the V translate button to the right edge of every page. When off, open the side panel from the popup or the context menu.",
    "번역 기록·페이지 캐시": "Translation history and page cache",
    "이 브라우저에 번역 기록 저장": "Save translation history in this browser",
    "기록은 최근 100건, 사이트 번역본은 최근 20건을 브라우저 내부에만 보관합니다. 번역본은 건당 최대 8MB이며 API 키는 기록에 포함하지 않습니다.":
      "Stores the latest 100 history items and 20 page snapshots only in this browser. Each snapshot is limited to 8 MB, and API keys are never included.",
    "저장 상태를 확인하는 중입니다.": "Checking saved data…",
    "번역 기록과 저장된 사이트 번역본을 함께 관리합니다.":
      "Manage translation history and saved page snapshots together.",
    "기록·캐시 삭제": "Clear history and cache",
    "연결 테스트": "Test connection",
    "미리보기 확인": "Test preview",
    "설정 저장": "Save settings",
    "VertaPane 번역 기록": "VertaPane translation archive",
    "번역본을 불러오는 중": "Loading translation",
    "브라우저에 저장된 번역 기록": "Translation history stored in this browser",
    "원문 사이트 열기": "Open original site",
    "HTML 저장": "Save HTML",
    "번역본을 복원하고 있습니다": "Restoring translation",
    "이 브라우저에 저장된 페이지 스냅샷을 확인하는 중입니다.":
      "Checking the page snapshot stored in this browser.",
    "저장된 페이지 번역본": "Saved page translation",
    "VertaPane 개인정보 처리방침": "VertaPane Privacy Policy",
    "시행일 2026년 9월 26일": "Effective September 26, 2026",
    "번역에 필요한 데이터만": "Only the data needed for translation",
    "사용자가 요청할 때 처리합니다.": "is processed when you request it.",
    "VertaPane은 별도의 개발자 서버를 운영하지 않습니다. 실제 번역 요청은 사용자의 브라우저에서 사용자가 선택한 Amazon Bedrock 엔드포인트로 직접 전송됩니다. 여러 리전을 선택한 경우 요청 실패 시 다음 선택 리전으로 다시 전송될 수 있습니다.":
      "VertaPane does not operate a separate developer server. Translation requests are sent directly from your browser to the Amazon Bedrock endpoints you select. If multiple regions are selected, a failed request may be retried in the next region.",
    "문서 목차": "Document sections",
    "처리 데이터": "Data processed",
    "이용 목적": "Purpose",
    "제3자 처리": "Third-party processing",
    "보관·삭제": "Retention and deletion",
    "권한": "Permissions",
    "처리하는 데이터": "Data we process",
    "웹사이트 콘텐츠": "Website content",
    "사용자가 번역을 실행한 선택 문장, 현재 화면 또는 페이지의 표시 텍스트를 처리합니다. 사용자가 자동 번역 기능을 켠 경우 새로 표시되는 텍스트도 번역 요청에 포함될 수 있습니다.":
      "We process selected text, visible content, or page text when you start a translation. Newly displayed text may also be included when automatic translation is enabled.",
    "기본적으로 사용자가 입력한 키는 메모리에만 존재하는 세션 저장소에 보관하며, Chrome 종료 또는 확장 프로그램 재로드·업데이트·사용 중지 시 삭제됩니다.":
      "By default the key you enter is held in memory-only session storage and is removed when Chrome closes or the extension is reloaded, updated, or disabled.",
    "설정에서 “이 기기에 키 저장”을 직접 켜면 브라우저를 다시 열어도 키를 쓸 수 있도록 이 기기의 로컬 저장소에도 함께 보관합니다. 이 저장소는 암호화되지 않으므로 해당 기기를 사용할 수 있는 사람이나 프로그램이 키를 읽을 수 있습니다.":
      "If you turn on “Store the key on this device” in settings, the key is also kept in this device's local storage so it remains available after you reopen the browser. That storage is not encrypted, so anyone or anything with access to the device can read the key.",
    "이 설정은 기본값이 꺼짐이며 언제든 다시 끌 수 있고, 끄고 저장하면 기기에 저장된 키를 즉시 삭제합니다. 번역 기록에는 어느 경우에도 키를 저장하지 않습니다.":
      "The setting is off by default and can be turned off again at any time; turning it off and saving deletes the key stored on the device immediately. The key is never written to translation history.",
    "API 키 기본값: 현재 Chrome 세션 동안만 보관": "API key default: kept only for the current Chrome session",
    "“이 기기에 키 저장”을 켠 경우 API 키: 사용자가 끄거나 삭제할 때까지 이 기기에 보관":
      "API key with “Store the key on this device” enabled: kept on this device until you turn it off or delete it",
    "사용자가 직접 입력한 키는": "The key you enter is stored in",
    "에만 보관됩니다. 디스크의 로컬 설정이나 번역 기록에는 저장하지 않으며 Chrome 종료, 확장 프로그램 재로드·업데이트·사용 중지 시 삭제될 수 있습니다.":
      " for the current browser session only. It is not stored in local settings on disk or translation history and may be removed when Chrome closes or the extension is reloaded, updated, or disabled.",
    "보관됩니다. 디스크의 로컬 설정이나 번역 기록에는 저장하지 않으며 Chrome 종료, 확장 프로그램 재로드·업데이트·사용 중지 시 삭제될 수 있습니다.":
      "It is not stored in local settings on disk or translation history and may be removed when Chrome closes or the extension is reloaded, updated, or disabled.",
    "방문 URL과 페이지 제목": "Visited URL and page title",
    "번역 기록 기능이 켜진 경우 기록 식별과 원문 다시 열기를 위해 현재 브라우저에 저장합니다. URL과 페이지 제목은 Bedrock 번역 요청에 포함하지 않습니다.":
      "When history is enabled, these are stored in the current browser to identify records and reopen the original page. URLs and page titles are not included in Bedrock translation requests.",
    "번역 기록과 페이지 스냅샷": "Translation history and page snapshots",
    "선택·직접 입력 번역은 최근 100건, 사이트 번역 HTML은 최근 20건을 현재 브라우저에 보관할 수 있습니다. 페이지 스냅샷은 건당 최대 8MB입니다.":
      "The browser can retain up to 100 selection or manual translations and 20 recent translated-page HTML snapshots. Each snapshot is limited to 8 MB.",
    "설정 정보": "Settings data",
    "언어, 모델 ID, 선택한 AWS 리전 목록, 번역 스타일, 기록 사용 여부와 같은 환경설정을 현재 브라우저에 저장합니다.":
      "Settings such as language, model ID, selected AWS regions, translation style, and history preference are stored in the current browser.",
    "데이터 이용 목적": "How data is used",
    "데이터는 사용자가 요청한 번역 제공, 선택 번역 결과의 페이지 적용, 번역 기록 복원, 토큰·응답시간 표시와 설정 유지에만 사용합니다.":
      "Data is used only to provide requested translations, apply selection translations, restore history, display token and response-time metrics, and retain settings.",
    "광고, 사용자 추적, 행동 프로파일링, 신용평가 또는 데이터 판매 목적으로 사용하지 않습니다.":
      "Data is not used for advertising, user tracking, behavioral profiling, credit evaluation, or sale.",
    "외부 전송과 제3자 처리": "External transfer and third-party processing",
    "사용자가 실제 번역을 실행하면 번역할 텍스트, 목표 언어, 원문 언어 설정과 문체 설정이 사용자가 선택한 AWS 리전의 Amazon Bedrock으로 HTTPS 전송됩니다. 여러 리전을 선택하면 오류 발생 시 다음 리전으로 동일한 번역 요청을 다시 보낼 수 있습니다. 인증을 위해 사용자가 입력한 API 키가 해당 요청의 Authorization 헤더에 사용됩니다.":
      "When you start a real translation, the text, target language, source-language setting, and style setting are sent over HTTPS to Amazon Bedrock in your selected AWS regions. With multiple regions selected, the same request may be retried in the next region after an error. The API key you entered is used in the request Authorization header.",
    "사용자가 실제 번역을 실행하면 번역할 텍스트, 목표 언어, 원문 언어 설정과 문체 설정이 사용자가 선택한 AWS 리전의 Amazon Bedrock으로 HTTPS 전송됩니다. 여러 리전을 선택하면 오류 발생 시 다음 리전으로 동일한 번역 요청을 다시 보낼 수 있습니다. 인증을 위해 세션 API 키가 해당 요청의 Authorization 헤더에 사용됩니다.":
      "When you start a real translation, the text, target language, source-language setting, and style setting are sent over HTTPS to Amazon Bedrock in your selected AWS regions. With multiple regions selected, the same request may be retried in the next region after an error. The session API key is used in the request Authorization header.",
    "Amazon Bedrock의 데이터 처리는 사용자의 AWS 계정 설정과 AWS 약관 및 개인정보 관련 정책의 적용을 받습니다. VertaPane 개발자는 번역 요청을 중계하는 별도 서버를 운영하지 않으며 데이터를 판매하거나 다른 제3자에게 제공하지 않습니다.":
      "Amazon Bedrock processing is governed by your AWS account settings, AWS terms, and applicable privacy policies. The VertaPane developer does not operate a translation relay server, sell data, or provide it to other third parties.",
    "미리보기 모드에서는 번역 텍스트와 API 키가 외부로 전송되지 않습니다.":
      "In preview mode, translation text and API keys are not sent externally.",
    "보관 기간과 삭제 방법": "Retention and deletion",
    "API 키: 현재 Chrome 세션 동안만 보관": "API key: retained only for the current Chrome session",
    "선택·직접 입력·페이지 기록: 최근 100건까지 보관":
      "Selection, manual, and page history: up to 100 recent items",
    "번역 페이지 스냅샷: 최근 20건, 건당 최대 8MB까지 보관":
      "Translated page snapshots: up to 20 recent items, 8 MB each",
    "사이드바의 기록 화면에서 개별 기록 또는 전체 기록을 삭제할 수 있습니다. 설정에서 기록 저장을 끌 수 있으며, 데이터 처리 동의를 철회하고 저장하면 세션과 기기에 저장된 API 키가 모두 삭제되고 이후 외부 번역 요청이 차단됩니다. “이 기기에 키 저장”을 끄고 저장해도 기기에 저장된 키가 삭제됩니다. 확장 프로그램을 제거하면 Chrome이 해당 확장 프로그램의 로컬 저장 데이터를 삭제합니다.":
      "You can delete individual or all records from the side-panel history view. History can be disabled in settings. Withdrawing consent and saving removes the API key from both session and device storage and blocks subsequent external translation requests. Turning off “Store the key on this device” and saving also deletes the key stored on the device. Removing the extension causes Chrome to delete its local extension data.",
    "사이드바의 기록 화면에서 개별 기록 또는 전체 기록을 삭제할 수 있습니다. 설정에서 기록 저장을 끌 수 있으며, 데이터 처리 동의를 철회하고 저장하면 세션 API 키가 삭제되고 이후 외부 번역 요청이 차단됩니다. 확장 프로그램을 제거하면 Chrome이 해당 확장 프로그램의 로컬 저장 데이터를 삭제합니다.":
      "You can delete individual or all records from the side-panel history view. History can be disabled in settings. Withdrawing consent and saving removes the session API key and blocks subsequent external translation requests. Removing the extension causes Chrome to delete its local extension data.",
    "브라우저 권한 사용": "Browser permissions",
    "웹사이트 접근: 사용자가 요청한 페이지의 표시 텍스트를 읽고 번역문을 적용하기 위해 사용":
      "Website access: reads visible text and applies translations on pages you request",
    "저장소: 설정, 동의 상태와 선택적 번역 기록을 보관하기 위해 사용":
      "Storage: retains settings, consent status, and optional translation history",
    "컨텍스트 메뉴: 선택 문장·전체 페이지 번역 명령을 제공하기 위해 사용":
      "Context menus: provides selected-text and full-page translation commands",
    "사이드 패널: 번역 작업 공간과 기록 화면을 제공하기 위해 사용":
      "Side panel: provides the translation workspace and history view",
    "선택적 AWS 호스트 접근: 사용자가 선택한 Bedrock 리전들로 번역 요청을 보내고 오류 시 다음 리전으로 전환하기 위해 사용":
      "Optional AWS host access: sends requests to selected Bedrock regions and fails over to the next region after an error",
    "Chrome 웹 스토어 제한적 사용": "Chrome Web Store limited use",
    "VertaPane의 사용자 데이터 사용은 확장 프로그램의 단일 목적인 웹페이지 번역 제공으로 제한됩니다. 사용자 데이터는 맞춤 광고, 데이터 판매, 대출·신용 판단 또는 본 기능과 무관한 목적으로 사용되지 않습니다.":
      "VertaPane limits user-data use to its single purpose of webpage translation. User data is not used for personalized advertising, data sale, lending or credit decisions, or purposes unrelated to this feature.",
    "방침 변경과 문의": "Policy changes and contact",
    "데이터 처리 방식이 변경되면 이 문서의 시행일을 갱신하고 필요한 경우 확장 프로그램에서 다시 동의를 받습니다.":
      "If data processing changes, this policy's effective date will be updated and the extension will request consent again when required.",
    "개인정보 관련 문의는 Chrome 웹 스토어의 VertaPane 등록 페이지에 표시된 개발자 지원 이메일을 이용해 주세요.":
      "For privacy questions, use the developer support email shown on the VertaPane Chrome Web Store listing.",
    "미리보기 모드를 저장했습니다.": "Preview mode saved.",
    "설정을 저장했습니다. API 키는 현재 세션에서만 유지됩니다.":
      "Settings saved. The API key remains available only for this session.",
    "설정을 저장했습니다. API 키를 이 기기에 저장했습니다.":
      "Settings saved. The API key is stored on this device.",
    "동의를 철회하고 세션 API 키를 삭제했습니다.":
      "Consent withdrawn and the session API key removed.",
    "동의를 철회하고 저장된 API 키를 삭제했습니다.":
      "Consent withdrawn and the stored API key removed.",
    "연결을 확인하는 중…": "Testing connection…",
    "데이터 처리 안내를 확인하고 동의해 주세요.":
      "Review the data processing notice and provide consent.",
    "설정에서 데이터 처리 안내를 확인하고 동의해 주세요.":
      "Review and accept the data processing notice in settings.",
    "Bedrock API 키를 입력해 주세요.": "Enter a Bedrock API key.",
    "연결에 실패했습니다.": "Connection failed.",
    "미리보기 모드가 정상적으로 동작합니다.": "Preview mode is working.",
    "페이지 번역 모델 ID를 입력해 주세요.": "Enter a page translation model ID.",
    "Bedrock 리전을 하나 이상 선택해 주세요.": "Select at least one Bedrock region.",
    "비교할 모델을 하나 이상 선택해 주세요.": "Select at least one comparison model.",
    "저장 상태를 확인할 수 없습니다.": "Unable to check saved data.",
    "저장된 번역 기록과 페이지 캐시를 모두 삭제할까요?":
      "Delete all translation history and page cache data?",
    "삭제하지 못했습니다.": "Unable to delete the data.",
    "번역 기록과 페이지 캐시를 삭제했습니다.":
      "Translation history and page cache deleted.",
    "현재 세션에 API 키가 연결되어 있습니다. Chrome 종료·확장 재로드 시 삭제됩니다.":
      "An API key is connected for this session. It is removed when Chrome closes or the extension reloads.",
    "권장 비교 모델 3개를 선택했습니다.": "Selected three recommended comparison models.",
    "선택한 Bedrock 리전들의 접속 권한이 필요합니다.":
      "Access permission is required for the selected Bedrock regions.",
    "Chrome 설정 페이지와 웹 스토어에서는 확장 프로그램을 실행할 수 없습니다.":
      "The extension cannot run on Chrome settings pages or the Chrome Web Store.",
    "번역을 시작하지 못했습니다.": "Unable to start translation.",
    "진행 중인 번역이 없습니다.": "No translation is currently in progress.",
    "번역 중지 요청을 보냈습니다.": "Cancellation requested.",
    "이 페이지에서는 번역을 시작할 수 없습니다.":
      "Translation cannot be started on this page.",
    "사이드바를 열지 못했습니다.": "Unable to open the side panel.",
    "이 페이지에서는 원문 복원을 사용할 수 없습니다.":
      "The original cannot be restored on this page.",
    "번역본을 저장하지 못했습니다.": "Unable to save the translation.",
    "이 페이지에서는 번역본을 저장할 수 없습니다.":
      "The translation cannot be saved on this page.",
    "현재 세션의 Bedrock API 키를 연결해 주세요.":
      "Connect a Bedrock API key for the current session.",
    "선택 문장을 가져왔습니다.": "Selected text loaded.",
    "선택된 문장이 없습니다.": "No text is selected.",
    "이 페이지에서는 선택 문장을 가져올 수 없습니다.":
      "Selected text cannot be read from this page.",
    "번역할 문장을 입력하거나 페이지에서 선택해 주세요.":
      "Enter text or select text on the page.",
    "사이드바 번역은 한 번에 12,000자까지 지원합니다.":
      "Side-panel translation supports up to 12,000 characters at a time.",
    "번역 요청에 실패했습니다.": "Translation request failed.",
    "번역 결과가 비어 있습니다.": "The translation result is empty.",
    "번역이 완료되었습니다.": "Translation completed.",
    "미리보기 모드에서는 번역하지 않고 원문을 그대로 둡니다.":
      "Preview mode leaves the original text as it is instead of translating it.",
    "기록에서 불러옴": "Loaded from history",
    "긴 기록은 일부만 보관되었습니다.": "Only part of this long record was retained.",
    "기록을 불러왔습니다.": "History item loaded.",
    "저장된 번역 기록을 모두 삭제할까요?": "Delete all saved translation history?",
    "번역문을 복사했습니다.": "Translation copied.",
    "선택 문구에 적용하지 못했습니다.": "Unable to apply the translation to the selection.",
    "원문 아래에 번역문을 삽입했습니다.":
      "Inserted the translation below the original.",
    "선택 문구를 번역문으로 교체했습니다.":
      "Replaced the selected text with the translation.",
    "적용을 되돌리지 못했습니다.": "Unable to undo the applied translation.",
    "적용 전 상태로 되돌렸습니다.": "Restored the state before applying the translation.",
    "페이지를 원문으로 복원했습니다.": "Restored the original page.",
    "이미 번역 중입니다.": "A translation is already in progress.",
    "번역할 문장을 먼저 선택해 주세요.": "Select text to translate first.",
    "비교할 문장을 먼저 선택해 주세요.": "Select text to compare first.",
    "번역할 새 텍스트를 찾지 못했습니다.": "No new text was found to translate.",
    "번역을 중지했습니다.": "Translation stopped.",
    "페이지 번역이 끝난 뒤 다시 시도해 주세요.":
      "Try again after the page translation finishes.",
    "선택 문장의 번역 결과가 비어 있습니다.":
      "The selected-text translation result is empty.",
    "모델 비교 요청에 실패했습니다.": "Model comparison request failed.",
    "일부 문장의 번역 결과가 누락되었습니다.":
      "Translation results are missing for some text.",
    "원문으로 되돌렸습니다.": "Restored the original.",
    "먼저 페이지를 번역해 주세요.": "Translate the page first.",
    "저장할 번역본이 없습니다.": "There is no translation to save.",
    "번역본 HTML 저장을 시작했습니다.": "Started saving the translated HTML.",
    "적용할 번역문이 없습니다.": "There is no translation to apply.",
    "페이지에서 적용할 문장을 다시 선택해 주세요.":
      "Select the text to apply again on the page.",
    "HTML 구조가 복잡해 이 영역에는 안전하게 적용할 수 없습니다.":
      "This selection has complex HTML and cannot be modified safely.",
    "선택 문구를 교체했습니다.": "Replaced the selected text.",
    "이 선택 영역은 교체할 수 없습니다.": "This selection cannot be replaced.",
    "번역문을 삽입할 안전한 위치를 찾지 못했습니다.":
      "No safe location was found for inserting the translation.",
    "원문을 유지하고 번역문을 아래에 삽입했습니다.":
      "Kept the original and inserted the translation below it.",
    "삽입한 번역문을 제거했습니다.": "Removed the inserted translation.",
    "이 영역에는 번역문을 안전하게 적용할 수 없습니다.":
      "The translation cannot be applied safely to this selection.",
    "교체할 선택 영역이 변경되었습니다.": "The selection to replace has changed.",
    "선택 영역을 번역문으로 교체했습니다.":
      "Replaced the selection with the translation.",
    "되돌릴 선택 번역이 없습니다.": "There is no selection translation to undo.",
    "적용 후 내용이 변경되어 자동으로 되돌릴 수 없습니다.":
      "The content changed after applying, so it cannot be undone automatically.",
    "선택 번역을 되돌리지 못했습니다.": "Unable to undo the selection translation.",
    "HTML 구조 보호를 위해 이 영역은 복사만 지원합니다.":
      "To protect the HTML structure, this selection supports copying only.",
    "선택 영역 내부의 링크와 글자 서식이 제거될 수 있습니다.":
      "Links and text formatting inside the selection may be removed.",
    "확장 프로그램 연결이 끊어졌습니다.": "The extension connection was lost.",
    "확장 프로그램 연결이 끊어졌습니다": "The extension connection was lost",
    "확장 프로그램을 다시 로드한 뒤 현재 페이지도 새로고침해 주세요.":
      "Reload the extension, then refresh the current page.",
    "기록 주소가 올바르지 않습니다.": "The history URL is invalid.",
    "번역 기록에서 다시 열어 주세요.": "Open it again from translation history.",
    "저장된 번역본을 찾을 수 없습니다.": "The saved translation could not be found.",
    "번역본을 열 수 없습니다.": "Unable to open the translation.",
    "번역 기록을 찾을 수 없습니다.": "Translation history could not be found.",
    "번역 기록 ID가 올바르지 않습니다.": "The translation history ID is invalid.",
    "이 브라우저에서는 번역본 캐시를 사용할 수 없습니다.":
      "Page snapshot caching is unavailable in this browser.",
    "번역본 캐시를 열지 못했습니다.": "Unable to open the page snapshot cache.",
    "번역본을 읽지 못했습니다.": "Unable to read the saved translation.",
    "번역본 캐시 작업에 실패했습니다.": "The page snapshot cache operation failed.",
    "번역본 캐시 작업이 중단되었습니다.": "The page snapshot cache operation was interrupted.",
    "API 키가 없습니다. 확장 프로그램 설정에서 Bedrock API 키를 입력해 주세요.":
      "No API key is available. Enter a Bedrock API key in extension settings.",
    "비교할 문장이 없습니다.": "There is no text to compare.",
    "번역 결과 형식을 읽지 못했습니다.": "Unable to parse the translation result format.",
    "번역 결과에 translations 배열이 없습니다.":
      "The translation result does not contain a translations array.",
    "먼저 API 키를 저장해 주세요.": "Save an API key first.",
    "번역 전에 설정에서 데이터 처리 안내를 확인하고 동의해 주세요.":
      "Review and accept the data processing notice in settings before translating.",
    "Bedrock 요청 재시도 횟수를 초과했습니다.": "Bedrock request retry limit exceeded.",
    "Bedrock 리전 형식이 올바르지 않습니다.": "The Bedrock region format is invalid.",
    "Bedrock 모델 ID를 확인해 주세요.": "Check the Bedrock model ID.",
    "설정 화면에서 이 Bedrock 리전의 접속 권한을 허용해 주세요.":
      "Allow access to this Bedrock region in extension settings.",
    "사이드바를 열 창을 찾지 못했습니다.": "Unable to find a window for the side panel.",
    "Chrome 116 이상에서 사이드바를 사용할 수 있습니다.":
      "The side panel requires Chrome 116 or later.",
    "선택 문장 번역": "Translate selected text",
    "선택 문장 모델 비교": "Compare models for selected text",
    "현재 페이지 전체 번역": "Translate current page",
    "VertaPane 사이드바 열기": "Open VertaPane side panel",
    "동의 필요": "Consent required",
    "선택 문구 교체": "Replace selected text",
    "적용할 위치 없음": "No valid insertion point",
    "번역문 아래 삽입": "Insert translation below",
    "복잡한 영역은 복사만 가능": "Copy only for complex selections"
  });

  const KOREAN = new Map(
    Object.entries(ENGLISH).map(([korean, english]) => [normalize(english), korean])
  );
  const PROTECTED_SELECTORS = [
    "textarea",
    "input",
    ".i18n-user-content",
    ".history-source",
    ".history-translated",
    ".lingolayer-source",
    ".lingolayer-comparison-text",
    ".lingolayer-inline-translation p",
    ".lingolayer-translated:not(.is-loading)"
  ].join(",");
  const ATTRIBUTES = ["placeholder", "title", "aria-label"];

  let preference = "auto";
  let language = getBrowserLanguage();
  let observer = null;

  const ready = initialize();

  async function initialize() {
    try {
      const stored = await chrome.storage.local.get({ uiLanguage: "auto" });
      preference = normalizePreference(stored.uiLanguage);
    } catch {
      preference = "auto";
    }
    language = resolveLanguage(preference);
    if (typeof document !== "undefined") {
      applyDocument();
      observeDocument();
    }
    return language;
  }

  function getBrowserLanguage() {
    const value =
      typeof chrome !== "undefined" && chrome.i18n?.getUILanguage
        ? chrome.i18n.getUILanguage()
        : typeof navigator !== "undefined"
          ? navigator.language
          : "ko";
    return String(value || "").toLowerCase().startsWith("ko") ? "ko" : "en";
  }

  function normalizePreference(value) {
    return ["auto", "ko", "en"].includes(value) ? value : "auto";
  }

  function resolveLanguage(value) {
    return value === "auto" ? getBrowserLanguage() : value;
  }

  function normalize(value) {
    return String(value || "").replace(/\s+/g, " ").trim();
  }

  function translateText(value, targetLanguage = language) {
    if (typeof value !== "string" || !value.trim()) return value;
    const normalized = normalize(value);
    const exact =
      targetLanguage === "en"
        ? ENGLISH[normalized]
        : KOREAN.get(normalized);
    if (exact) return preserveOuterWhitespace(value, exact);
    return translatePatterns(value, targetLanguage);
  }

  function preserveOuterWhitespace(original, translated) {
    const leading = original.match(/^\s*/)?.[0] || "";
    const trailing = original.match(/\s*$/)?.[0] || "";
    return `${leading}${translated}${trailing}`;
  }

  function translatePatterns(value, targetLanguage) {
    if (targetLanguage === "en") {
      return value
        .replace(/약 ([\d.,A-Za-z]+) 토큰 · ([\d.,A-Za-z]+)개/g, "About $1 tokens · $2 items")
        .replace(/번역 기록 ([\d.,]+)건 · 페이지 캐시 ([\d.,]+)건/g, "History $1 items · Page cache $2 items")
        .replace(/([\d.,]+)개 문장을 번역했습니다\./g, "Translated $1 sentences.")
        .replace(/([\d.,]+)개 문장 번역/g, "$1 sentences translated")
        .replace(/([\d.,]+)개 문장/g, "$1 sentences")
        .replace(/([\d.,]+)건/g, "$1 items")
        .replace(/([\d.,]+)자/g, "$1 chars")
        .replace(/([\d.,]+)초/g, "$1s")
        .replace(/([\d.,]+) 토큰/g, "$1 tokens")
        .replace(/(\d+)\/(\d+) 선택/g, "$1/$2 selected")
        .replace(/Bedrock 리전은 최대 (\d+)개까지 선택할 수 있습니다\./g, "You can select up to $1 Bedrock regions.")
        .replace(/비교 모델은 최대 (\d+)개까지 선택할 수 있습니다\./g, "You can select up to $1 comparison models.")
        .replace(/Bedrock에 연결되었습니다\. 사용 리전:/g, "Connected to Bedrock. Region used:")
        .replace(/선택한 Bedrock 리전 ([\d.,]+)곳에서 요청하지 못했습니다\./g, "Requests failed in $1 selected Bedrock regions.")
        .replace(/([\d.,]+)곳/g, "$1 regions")
        .replace(/Bedrock 네트워크 연결에 실패했습니다:/g, "Bedrock network connection failed:")
        .replace(/Amazon Bedrock 요청 실패/g, "Amazon Bedrock request failed")
        .replace(/이 엔진은 (.+) 번역을 지원하지 않습니다\./g, "This engine does not support $1 translation.")
        .replace(/이 엔진은 (.+) 원문을 지원하지 않습니다\./g, "This engine does not support $1 source text.")
        .replace(/Apple 번역 · 기기 안 · /g, "Apple Translation · On-device · ")
        .replace(/Bergamot · 기기 안 · /g, "Bergamot · On-device · ")
        .replace(/모델 다운로드 (\d+)% · ([\d.]+)\/([\d.]+)MB/g, "Model download $1% · $2/$3MB")
        .replace(/모델 다운로드 (\d+)%/g, "Model download $1%")
        .replace(/현재 화면 번역 중/g, "Translating visible content")
        .replace(/전체 페이지 번역 중/g, "Translating entire page")
        .replace(/선택 문장 번역 중/g, "Translating selected text")
        .replace(/기록에서 불러옴/g, "Loaded from history")
        .replace(/호출 중/g, "Requesting")
        .replace(/미리보기/g, "Preview")
        .replace(/추가 토큰 ([\d.,]+)/g, "$1 additional tokens")
        .replace(/추가 토큰/g, "additional tokens")
        .replace(/ · Bedrock 요청 없음/g, " · No Bedrock request")
        .replace(/ · 캐시 · /g, " · Cache · ")
        .replace(/ · 실패$/g, " · Failed")
        .replace(/ · 번역본 저장됨/g, " · Snapshot saved")
        .replace(/ · 용량 초과/g, " · Too large")
        .replace(/ · 번역본 보관 만료/g, " · Snapshot expired")
        .replace(/ · 번역본 없음/g, " · No snapshot")
        .replace(/ 저장을 시작했습니다\./g, " download started.");
    }
    return value
      .replace(/About ([\d.,A-Za-z]+) tokens · ([\d.,A-Za-z]+) items/g, "약 $1 토큰 · $2개")
      .replace(/History ([\d.,]+) items · Page cache ([\d.,]+) items/g, "번역 기록 $1건 · 페이지 캐시 $2건")
      .replace(/Translated ([\d.,]+) sentences\./g, "$1개 문장을 번역했습니다.")
      .replace(/([\d.,]+) sentences translated/g, "$1개 문장 번역")
      .replace(/([\d.,]+) sentences/g, "$1개 문장")
      .replace(/([\d.,]+) items/g, "$1건")
      .replace(/([\d.,]+) chars/g, "$1자")
      .replace(/([\d.,]+)s\b/g, "$1초")
      .replace(/([\d.,]+) tokens/g, "$1 토큰")
      .replace(/(\d+)\/(\d+) selected/g, "$1/$2 선택")
      .replace(/You can select up to (\d+) Bedrock regions\./g, "Bedrock 리전은 최대 $1개까지 선택할 수 있습니다.")
      .replace(/You can select up to (\d+) comparison models\./g, "비교 모델은 최대 $1개까지 선택할 수 있습니다.")
      .replace(/Connected to Bedrock\. Region used:/g, "Bedrock에 연결되었습니다. 사용 리전:")
      .replace(/Requests failed in ([\d.,]+) selected Bedrock regions\./g, "선택한 Bedrock 리전 $1곳에서 요청하지 못했습니다.")
      .replace(/([\d.,]+) regions/g, "$1곳")
      .replace(/Bedrock network connection failed:/g, "Bedrock 네트워크 연결에 실패했습니다:")
      .replace(/Amazon Bedrock 요청 실패/g, "Amazon Bedrock request failed")
      .replace(/This engine does not support (.+) translation\./g, "이 엔진은 $1 번역을 지원하지 않습니다.")
      .replace(/This engine does not support (.+) source text\./g, "이 엔진은 $1 원문을 지원하지 않습니다.")
      .replace(/Apple Translation · On-device · /g, "Apple 번역 · 기기 안 · ")
      .replace(/Bergamot · On-device · /g, "Bergamot · 기기 안 · ")
      .replace(/Model download (\d+)% · ([\d.]+)\/([\d.]+)MB/g, "모델 다운로드 $1% · $2/$3MB")
      .replace(/Model download (\d+)%/g, "모델 다운로드 $1%")
      .replace(/Translating visible content/g, "현재 화면 번역 중")
      .replace(/Translating entire page/g, "전체 페이지 번역 중")
      .replace(/Translating selected text/g, "선택 문장 번역 중")
      .replace(/Loaded from history/g, "기록에서 불러옴")
      .replace(/Requesting/g, "호출 중")
      .replace(/Preview/g, "미리보기")
      .replace(/([\d.,]+) additional tokens/g, "추가 토큰 $1")
      .replace(/additional tokens/g, "추가 토큰")
      .replace(/ · No Bedrock request/g, " · Bedrock 요청 없음")
      .replace(/ · Cache · /g, " · 캐시 · ")
      .replace(/ · Failed$/g, " · 실패")
      .replace(/ · Snapshot saved/g, " · 번역본 저장됨")
      .replace(/ · Too large/g, " · 용량 초과")
      .replace(/ · Snapshot expired/g, " · 번역본 보관 만료")
      .replace(/ · No snapshot/g, " · 번역본 없음")
      .replace(/ download started\./g, " 저장을 시작했습니다.");
  }

  function applyDocument(root = document) {
    if (!root) return;
    const contentPage = !isExtensionPage();
    translateNode(root.documentElement || root, contentPage);
    document.documentElement.lang = language;
  }

  function translateNode(root, contentPage) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) {
      translateTextNode(root, contentPage);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
    if (contentPage && root.nodeType === Node.ELEMENT_NODE && !isExtensionUi(root)) {
      for (const extensionRoot of root.querySelectorAll?.(".lingolayer-ui, #lingolayer-root") || []) {
        if (extensionRoot.parentElement?.closest(".lingolayer-ui, #lingolayer-root")) continue;
        translateNode(extensionRoot, true);
      }
      return;
    }

    if (root.nodeType === Node.ELEMENT_NODE) translateAttributes(root, contentPage);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateTextNode(node, contentPage);
    if (root.querySelectorAll) {
      for (const element of root.querySelectorAll(ATTRIBUTES.map((name) => `[${name}]`).join(","))) {
        translateAttributes(element, contentPage);
      }
    }
  }

  function translateTextNode(node, contentPage) {
    const parent = node.parentElement;
    if (!parent || parent.matches(PROTECTED_SELECTORS) || parent.closest(PROTECTED_SELECTORS)) return;
    if (contentPage && !isExtensionUi(parent)) return;
    const translated = translateText(node.nodeValue);
    if (translated !== node.nodeValue) node.nodeValue = translated;
  }

  function translateAttributes(element, contentPage) {
    if (contentPage && !isExtensionUi(element)) return;
    for (const attribute of ATTRIBUTES) {
      if (!element.hasAttribute(attribute)) continue;
      const value = element.getAttribute(attribute);
      const translated = translateText(value);
      if (translated !== value) element.setAttribute(attribute, translated);
    }
  }

  function isExtensionUi(element) {
    return Boolean(element?.closest?.(".lingolayer-ui, #lingolayer-root"));
  }

  function isExtensionPage() {
    if (typeof document !== "undefined" && document.documentElement?.dataset.vertapaneSurface) {
      return true;
    }
    if (typeof location === "undefined") return false;
    try {
      return location.href.startsWith(chrome.runtime.getURL(""));
    } catch {
      return false;
    }
  }

  function observeDocument() {
    observer?.disconnect();
    const contentPage = !isExtensionPage();
    observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === "characterData") {
          translateTextNode(mutation.target, contentPage);
          continue;
        }
        if (mutation.type === "attributes") {
          translateAttributes(mutation.target, contentPage);
          continue;
        }
        for (const node of mutation.addedNodes) translateNode(node, contentPage);
      }
    });
    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRIBUTES
    });
  }

  async function setPreference(value) {
    preference = normalizePreference(value);
    language = resolveLanguage(preference);
    await chrome.storage.local.set({ uiLanguage: preference });
    if (typeof document !== "undefined") applyDocument();
    return language;
  }

  function getLanguage() {
    return language;
  }

  function getLocale() {
    return language === "en" ? "en-US" : "ko-KR";
  }

  if (typeof chrome !== "undefined" && chrome.storage?.onChanged) {
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== "local" || !changes.uiLanguage) return;
      preference = normalizePreference(changes.uiLanguage.newValue);
      language = resolveLanguage(preference);
      if (typeof document !== "undefined") applyDocument();
    });
  }

  globalThis.VertaPaneI18n = {
    ready,
    applyDocument,
    getLanguage,
    getLocale,
    setPreference,
    translateText
  };
})();
