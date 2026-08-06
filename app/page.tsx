"use client";

import { useEffect, useMemo, useState } from "react";

type SpotId = "kaiyuan" | "tianhou" | "luoyang";
type Screen = "intro" | "map" | "scene" | "reward" | "final";
type HintLevel = 0 | 1 | 2;

type HiddenItem = {
  id: string;
  name: string;
  clue: string;
  hint: string;
  fact: string;
  x: number;
  y: number;
};

type Position = { x: number; y: number };
type PositionOverrides = Record<SpotId, Record<string, Position>>;

type Spot = {
  id: SpotId;
  name: string;
  english: string;
  eyebrow: string;
  icon: string;
  mapX: number;
  mapY: number;
  scene: string;
  accent: string;
  mission: string;
  intro: string;
  fact: string;
  rewardTag: string;
  items: HiddenItem[];
};

const spots: Spot[] = [
  {
    id: "kaiyuan",
    name: "开元寺",
    english: "Kaiyuan Temple",
    eyebrow: "古城西北 · 佛教文化",
    icon: "塔",
    mapX: 28,
    mapY: 34,
    scene: "/assets/kaiyuan-scene.png",
    accent: "#b54c31",
    mission:
      "双塔在晨光里沉睡。庭院中有三处不起眼的线索，只有找到它们，飞鸟才会重新掠过塔顶。",
    intro:
      "开元寺是宋元泉州规模最大、官方地位最突出的佛教寺院。东西塔穿越近千年，至今仍守望着古城。",
    fact: "当最后一个线索被找到，飞鸟掠过塔顶，阳光唤醒双塔。",
    rewardTag: "双塔守望",
    items: [
      {
        id: "lion",
        name: "石狮",
        clue: "它常守在寺庙或宅院入口，人们借它寄托守护空间、带来安宁的愿望。",
        hint: "画面左下方，榕树旁的石阶前",
        fact: "石狮并不只是装饰。传统建筑常把它置于入口附近，寄托守护、辟邪与安宁的愿望。",
        x: 8.5,
        y: 76.5,
      },
      {
        id: "lotus",
        name: "莲花砖",
        clue: "它被刻进脚下的石板，在佛教文化里常象征清净、觉悟与新生。",
        hint: "庭院最下方中央的石板路上",
        fact: "莲花生于淤泥而不染，因此常被佛教艺术用来象征清净、觉悟与新生。",
        x: 51,
        y: 92,
      },
      {
        id: "swallow",
        name: "屋檐飞鸟",
        clue: "它停在高高的屋檐上，像在等待双塔醒来后的第一束阳光。",
        hint: "画面右上方的屋檐尖角",
        fact: "闽南传统建筑常见高高翘起的燕尾脊，因形似燕尾而得名，也是泉州古城天际线的重要特征。",
        x: 95,
        y: 18,
      },
    ],
  },
  {
    id: "tianhou",
    name: "天后宫",
    english: "Tianhou Temple",
    eyebrow: "古城南端 · 海丝信仰",
    icon: "帆",
    mapX: 51,
    mapY: 74,
    scene: "/assets/tianhou-scene.png",
    accent: "#d75b3f",
    mission:
      "一艘福船停在刺桐港，迟迟没有启航。三件与远航有关的线索，正散落在庙宇与市集之间。",
    intro:
      "泉州天后宫南临晋江与古港。妈祖信仰伴随商人与船队，从这里沿着海上丝绸之路传播远方。",
    fact: "罗盘归位、香火点亮，福船将从刺桐港扬帆。",
    rewardTag: "向海而生",
    items: [
      {
        id: "compass",
        name: "罗盘",
        clue: "远航者会借助它辨认方向，避免在茫茫海面迷失。",
        hint: "画面左下方商人的木桌上",
        fact: "宋元时期，指南针广泛应用于航海，帮助商船跨越季风海域，也让泉州港与更远的世界连接起来。",
        x: 23.5,
        y: 86,
      },
      {
        id: "mazu",
        name: "妈祖像",
        clue: "船员出海前常向她祈求一路平安、顺风归来。",
        hint: "画面左侧庙宇内的神龛中",
        fact: "泉州天后宫见证了妈祖信仰随海洋贸易传播。对许多船员和商人而言，妈祖是海上平安的守护者。",
        x: 18.5,
        y: 41,
      },
      {
        id: "silk",
        name: "丝绸",
        clue: "它柔软轻薄，却曾沿海上贸易航线连接遥远的东西方。",
        hint: "画面右下方的货物堆上",
        fact: "丝绸、瓷器与香料等货物在泉州港汇聚，使宋元泉州成为世界海洋商贸网络的重要节点。",
        x: 80,
        y: 85,
      },
    ],
  },
  {
    id: "luoyang",
    name: "洛阳桥",
    english: "Luoyang Bridge",
    eyebrow: "古城东北 · 古代工程",
    icon: "桥",
    mapX: 78,
    mapY: 27,
    scene: "/assets/luoyang-scene.png",
    accent: "#3f7f78",
    mission:
      "潮水漫过洛阳江，古桥仿佛遗忘了自己的建造秘密。找回三处线索，让石梁重新连接两岸。",
    intro:
      "洛阳桥横跨洛阳江入海口。船形桥墩分水减压，“养蛎固基”则让牡蛎帮助加固桥基。",
    fact: "海蛎附上桥基，石梁一节节连接，千年古桥重新苏醒。",
    rewardTag: "桥通海陆",
    items: [
      {
        id: "pier",
        name: "船形桥墩",
        clue: "它的前端像船头，能把迎面而来的水流分向两侧。",
        hint: "画面下方偏右、正迎着水流的桥墩",
        fact: "洛阳桥采用船形桥墩，尖端可以分水减压，降低潮水对桥身的冲击。",
        x: 57,
        y: 70,
      },
      {
        id: "lion",
        name: "石狮",
        clue: "它守在桥头，人们借它表达护佑往来平安的愿望。",
        hint: "画面右上方的桥头岸边",
        fact: "石狮常被放置在桥梁、寺庙与宅院等重要入口，既是装饰，也承载守护与吉祥的寓意。",
        x: 89,
        y: 36,
      },
      {
        id: "oyster",
        name: "海蛎",
        clue: "它本来生活在海里，却被古人请来帮助桥基牢牢站住。",
        hint: "画面左下角、贴着礁石生长",
        fact: "洛阳桥使用“养蛎固基”：让牡蛎附着并连接桥基石块，是古代工程智慧的代表。",
        x: 10,
        y: 87,
      },
    ],
  },
];

const STORAGE_KEY = "find-quanzhou-progress";
const POSITION_KEY = "find-quanzhou-hotspots-v1";

function emptyPositionOverrides(): PositionOverrides {
  return { kaiyuan: {}, tianhou: {}, luoyang: {} };
}

function readPositionOverrides(): PositionOverrides {
  if (typeof window === "undefined") return emptyPositionOverrides();
  try {
    const saved = JSON.parse(localStorage.getItem(POSITION_KEY) ?? "{}");
    const next = emptyPositionOverrides();
    spots.forEach((spot) => {
      spot.items.forEach((item) => {
        const value = saved?.[spot.id]?.[item.id];
        if (
          value &&
          Number.isFinite(value.x) &&
          Number.isFinite(value.y) &&
          value.x >= 0 &&
          value.x <= 100 &&
          value.y >= 0 &&
          value.y <= 100
        ) {
          next[spot.id][item.id] = { x: value.x, y: value.y };
        }
      });
    });
    return next;
  } catch {
    return emptyPositionOverrides();
  }
}

function resolvedPositions(overrides: PositionOverrides) {
  return Object.fromEntries(
    spots.map((spot) => [
      spot.id,
      Object.fromEntries(
        spot.items.map((item) => [
          item.id,
          overrides[spot.id][item.id] ?? { x: item.x, y: item.y },
        ]),
      ),
    ]),
  );
}

function readProgress(): SpotId[] {
  if (typeof window === "undefined") return [];
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(value)
      ? value.filter((id): id is SpotId => spots.some((spot) => spot.id === id))
      : [];
  } catch {
    return [];
  }
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [activeId, setActiveId] = useState<SpotId>("kaiyuan");
  const [completed, setCompleted] = useState<SpotId[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [hintLevel, setHintLevel] = useState<HintLevel>(0);
  const [awaken, setAwaken] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [foundCard, setFoundCard] = useState<HiddenItem | null>(null);
  const [adminMode, setAdminMode] = useState(false);
  const [positionOverrides, setPositionOverrides] = useState<PositionOverrides>(
    emptyPositionOverrides,
  );

  const active = useMemo(() => {
    const spot = spots.find((entry) => entry.id === activeId) ?? spots[0];
    return {
      ...spot,
      items: spot.items.map((item) => ({
        ...item,
        ...(positionOverrides[spot.id][item.id] ?? {}),
      })),
    };
  }, [activeId, positionOverrides]);

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      let positions = readPositionOverrides();
      try {
        const response = await fetch("/api/hotspots", { cache: "no-store" });
        if (response.ok) {
          const data = (await response.json()) as {
            positions?: PositionOverrides | null;
          };
          if (data.positions) {
            positions = data.positions;
            localStorage.setItem(POSITION_KEY, JSON.stringify(positions));
          }
        }
      } catch {
        // Keep the browser copy when the shared store is temporarily unavailable.
      }

      if (!cancelled) {
        setCompleted(readProgress());
        setPositionOverrides(positions);
        setAdminMode(new URLSearchParams(window.location.search).get("admin") === "1");
        setLoaded(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
  }, [completed, loaded]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen, adminMode]);

  function startSpot(id: SpotId) {
    setActiveId(id);
    setFound([]);
    setHintLevel(0);
    setAwaken(false);
    setFoundCard(null);
    setScreen("scene");
  }

  function findItem(item: HiddenItem) {
    if (found.includes(item.id) || awaken) return;
    const next = [...found, item.id];
    setFound(next);
    setFoundCard(item);
  }

  function closeFoundCard() {
    setFoundCard(null);
    if (found.length === active.items.length) {
      setAwaken(true);
      window.setTimeout(() => {
        setCompleted((current) =>
          current.includes(active.id) ? current : [...current, active.id],
        );
        setScreen("reward");
      }, 2300);
    }
  }

  function updatePositions(next: PositionOverrides) {
    setPositionOverrides(next);
    localStorage.setItem(POSITION_KEY, JSON.stringify(next));
  }

  function openAdmin() {
    window.history.replaceState(null, "", "?admin=1");
    setAdminMode(true);
  }

  function closeAdmin() {
    window.history.replaceState(null, "", window.location.pathname);
    setAdminMode(false);
    setScreen("map");
  }

  function returnToMap() {
    setScreen(completed.length === spots.length ? "final" : "map");
    setAwaken(false);
    setHintLevel(0);
  }

  function resetGame() {
    setCompleted([]);
    setFound([]);
    setAwaken(false);
    setScreen("map");
    localStorage.removeItem(STORAGE_KEY);
  }

  if (adminMode) {
    return (
      <AdminCalibration
        overrides={positionOverrides}
        onChange={updatePositions}
        onClose={closeAdmin}
      />
    );
  }

  return (
    <main className="game-shell">
      <div className="paper-grain" aria-hidden="true" />

      {screen === "intro" && (
        <section className="intro-screen">
          <div className="intro-cloud cloud-one" />
          <div className="intro-cloud cloud-two" />
          <div className="intro-card">
            <p className="kicker">QUANZHOU HIDDEN OBJECTS</p>
            <div className="title-mark" aria-hidden="true">
              <span>泉</span>
            </div>
            <h1>找一找泉州</h1>
            <p className="intro-copy">
              三处文化地标，九件隐藏线索。
              <br />
              每找到一件，泉州就苏醒一点。
            </p>
            <button className="primary-button" onClick={() => setScreen("map")}>
              开始探索
              <span aria-hidden="true">→</span>
            </button>
            <p className="microcopy">点击探索 · 横屏体验更佳</p>
          </div>
          <div className="intro-stamp">3–5 MIN</div>
        </section>
      )}

      {screen === "map" && (
        <section className="map-screen">
          <header className="topbar">
            <div className="brand">
              <span className="brand-seal">泉</span>
              <div>
                <strong>找一找泉州</strong>
                <small>唤醒一座海丝古城</small>
              </div>
            </div>
            <div className="progress-chip">
              <span className="progress-dots" aria-hidden="true">
                {spots.map((spot) => (
                  <i
                    key={spot.id}
                    className={completed.includes(spot.id) ? "done" : ""}
                  />
                ))}
              </span>
              <b>{completed.length}</b> / {spots.length} 已探索
            </div>
          </header>

          <div className="map-stage">
            <img
              className="map-art"
              src="/assets/quanzhou-map.png"
              alt="泉州古城、洛阳江与泉州湾的手绘地图"
            />
            <div className="map-wash" />
            <div className="map-title">
              <p>刺桐城探索图</p>
              <span>点击一处地标，寻找文化线索</span>
            </div>

            {spots.map((spot) => {
              const isDone = completed.includes(spot.id);
              return (
                <button
                  key={spot.id}
                  className={`map-pin ${isDone ? "complete" : ""}`}
                  style={
                    {
                      left: `${spot.mapX}%`,
                      top: `${spot.mapY}%`,
                      "--spot": spot.accent,
                    } as React.CSSProperties
                  }
                  onClick={() => startSpot(spot.id)}
                  aria-label={`${spot.name}${isDone ? "，已探索，可再次游玩" : "，开始探索"}`}
                >
                  <span className="pin-pulse" />
                  <span className="pin-icon">{isDone ? "✓" : spot.icon}</span>
                  <span className="pin-label">
                    <b>{spot.name}</b>
                    <small>{isDone ? "已唤醒 · 再玩一次" : spot.eyebrow}</small>
                  </span>
                </button>
              );
            })}

            <div className="map-legend">
              <span>
                <i className="legend-dot available" /> 可探索
              </span>
              <span>
                <i className="legend-dot explored" /> 已唤醒
              </span>
            </div>
          </div>

          <footer className="map-footer">
            <p>
              “市井十洲人，涨海声中万国商”
              <span>— 宋元泉州，世界海洋商贸中心</span>
            </p>
            <div className="map-tools">
              <button className="admin-link" onClick={openAdmin}>
                <span aria-hidden="true">⚙</span> 热点校准
              </button>
              {completed.length > 0 && (
                <button className="text-button" onClick={resetGame}>
                  重置探索
                </button>
              )}
            </div>
          </footer>
        </section>
      )}

      {screen === "scene" && (
        <section
          className={`scene-screen scene-${active.id} ${awaken ? "is-awake" : ""}`}
          style={{ "--accent": active.accent } as React.CSSProperties}
        >
          <header className="scene-header">
            <button className="back-button" onClick={() => setScreen("map")}>
              <span aria-hidden="true">←</span> 返回地图
            </button>
            <div className="scene-heading">
              <p>{active.english}</p>
              <h1>{active.name}</h1>
            </div>
            <div className="scene-count">
              <span>{found.length}</span> / {active.items.length}
            </div>
          </header>

          <div className="mission-strip">
            <div className="story-brief">
              <span className="mission-number">故事</span>
              <div>
                <p>{active.mission}</p>
                <small>还有 {active.items.length - found.length} 处线索等待发现</small>
              </div>
            </div>
            <div className="hint-system">
              {hintLevel >= 1 && (
                <div className={`item-list ${hintLevel === 2 ? "with-locations" : ""}`}>
                  {active.items.map((item, index) => (
                    <div
                      key={item.id}
                      className={`hint-item ${found.includes(item.id) ? "found" : ""}`}
                    >
                      <span>{found.includes(item.id) ? "✓" : "○"}</span>
                      <b>
                        {hintLevel === 2
                          ? item.name
                          : found.includes(item.id)
                            ? `已找到 · ${item.name}`
                            : `文化线索 ${index + 1}`}
                      </b>
                      <small>
                        {hintLevel === 2
                          ? found.includes(item.id)
                            ? "已经找到"
                            : item.hint
                          : item.clue}
                      </small>
                    </div>
                  ))}
                </div>
              )}
              {hintLevel === 0 && (
                <button className="hint-button" onClick={() => setHintLevel(1)}>
                  提示一 · 文化含义
                </button>
              )}
              {hintLevel === 1 && (
                <button className="hint-button secondary" onClick={() => setHintLevel(2)}>
                  还是找不到？揭晓名称和位置
                </button>
              )}
              {hintLevel === 2 && <span className="all-hints-open">已开启两级提示</span>}
            </div>
          </div>

          <div className="scene-scroll-wrap">
            <div className="scene-stage">
              <img src={active.scene} alt={`${active.name}手绘找物场景`} />
              <div className="scene-vignette" />

              {active.items.map((item, index) => {
                const isFound = found.includes(item.id);
                return (
                  <button
                    key={item.id}
                    className={`hotspot ${isFound ? "found" : ""}`}
                    style={{ left: `${item.x}%`, top: `${item.y}%` }}
                    onClick={() => findItem(item)}
                    aria-label={
                      hintLevel === 2 ? `找到${item.name}` : `寻找隐藏线索 ${index + 1}`
                    }
                  >
                    <span className="hotspot-ring" />
                    {isFound && <span className="found-check">✓</span>}
                  </button>
                );
              })}

              {active.id === "kaiyuan" && (
                <div className="awakening awakening-kaiyuan" aria-hidden="true">
                  <span className="sunbeam" />
                  <span className="bird bird-one">⌁</span>
                  <span className="bird bird-two">⌁</span>
                  <span className="bird bird-three">⌁</span>
                </div>
              )}
              {active.id === "tianhou" && (
                <div className="awakening awakening-tianhou" aria-hidden="true">
                  <span className="sailing-ship">⛵</span>
                  <span className="wake-line" />
                  <span className="sparkle s1">✦</span>
                  <span className="sparkle s2">✦</span>
                  <span className="sparkle s3">✦</span>
                </div>
              )}
              {active.id === "luoyang" && (
                <div className="awakening awakening-luoyang" aria-hidden="true">
                  <span className="bridge-glow" />
                  <span className="oyster-glow og1">✦</span>
                  <span className="oyster-glow og2">✦</span>
                  <span className="oyster-glow og3">✦</span>
                </div>
              )}

              {awaken && (
                <div className="awake-message">
                  <span>地点已唤醒</span>
                  <b>{active.rewardTag}</b>
                </div>
              )}
            </div>
          </div>

          <div className="scene-tip">
            <span>
              <i className="desktop-tip">先观察故事画面；需要帮助时，再依次打开两级提示</i>
              <i className="mobile-tip">左右滑动画面 · 可依次打开两级提示</i>
            </span>
            <span className="scene-progress-bar">
              <i style={{ width: `${(found.length / active.items.length) * 100}%` }} />
            </span>
          </div>

          {foundCard && (
            <div className="found-card-overlay" role="dialog" aria-modal="true">
              <article className="found-card">
                <p className="found-card-kicker">文化线索已找到 · FUN FACT</p>
                <span className="found-card-check" aria-hidden="true">
                  ✓
                </span>
                <small>你找到了</small>
                <h2>{foundCard.name}</h2>
                <p>{foundCard.fact}</p>
                <button className="primary-button" onClick={closeFoundCard}>
                  {found.length === active.items.length ? "唤醒地点" : "继续寻找"}
                  <span aria-hidden="true">→</span>
                </button>
              </article>
            </div>
          )}
        </section>
      )}

      {screen === "reward" && (
        <section
          className="reward-screen"
          style={{ "--accent": active.accent } as React.CSSProperties}
        >
          <div className="reward-confetti" aria-hidden="true">
            {Array.from({ length: 14 }).map((_, index) => (
              <i key={index} style={{ "--i": index } as React.CSSProperties} />
            ))}
          </div>
          <div className="reward-panel">
            <p className="reward-kicker">COLLECTION UNLOCKED</p>
            <div className={`postcard postcard-${active.id}`}>
              <img src={active.scene} alt="" />
              <div className="postcard-shade" />
              <span className="postcard-seal">{active.icon}</span>
              <div className="postcard-copy">
                <small>{active.eyebrow}</small>
                <h1>{active.name}</h1>
                <p>{active.english}</p>
              </div>
              <span className="postcard-stamp">已探索</span>
            </div>
            <div className="reward-story">
              <span className="story-label">泉州文化小档案</span>
              <p>{active.intro}</p>
              <blockquote>{active.fact}</blockquote>
            </div>
            <button className="primary-button" onClick={returnToMap}>
              {completed.length === spots.length ? "领取最终称号" : "收下收藏卡"}
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </section>
      )}

      {screen === "final" && (
        <section className="final-screen">
          <div className="final-rays" />
          <div className="final-panel">
            <p className="kicker">ALL LANDMARKS AWAKENED</p>
            <div className="trophy" aria-hidden="true">
              <span>泉</span>
            </div>
            <p className="final-overline">恭喜获得称号</p>
            <h1>泉州探索达人</h1>
            <p className="final-copy">
              你找到了 9 件文化线索，
              <br />
              唤醒了古城、海港与千年石桥。
            </p>
            <div className="mini-cards">
              {spots.map((spot) => (
                <div key={spot.id}>
                  <span>{spot.icon}</span>
                  <b>{spot.name}</b>
                  <small>✓ 已唤醒</small>
                </div>
              ))}
            </div>
            <button className="primary-button" onClick={resetGame}>
              再探索一次 <span aria-hidden="true">↻</span>
            </button>
          </div>
        </section>
      )}
    </main>
  );
}

function AdminCalibration({
  overrides,
  onChange,
  onClose,
}: {
  overrides: PositionOverrides;
  onChange: (next: PositionOverrides) => void;
  onClose: () => void;
}) {
  const [spotId, setSpotId] = useState<SpotId>("kaiyuan");
  const [selectedItemId, setSelectedItemId] = useState(spots[0].items[0].id);
  const [copied, setCopied] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const spot = spots.find((entry) => entry.id === spotId) ?? spots[0];
  const items = spot.items.map((item) => ({
    ...item,
    ...(overrides[spot.id][item.id] ?? {}),
  }));
  const selectedItem = items.find((item) => item.id === selectedItemId) ?? items[0];

  function chooseSpot(id: SpotId) {
    const nextSpot = spots.find((entry) => entry.id === id) ?? spots[0];
    setSpotId(id);
    setSelectedItemId(nextSpot.items[0].id);
    setCopied(false);
    setSaveFailed(false);
  }

  function placeHotspot(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
    const next: PositionOverrides = {
      ...overrides,
      [spotId]: {
        ...overrides[spotId],
        [selectedItem.id]: {
          x: Math.round(x * 10) / 10,
          y: Math.round(y * 10) / 10,
        },
      },
    };
    onChange(next);
    setCopied(false);
    setSaveFailed(false);
  }

  async function copyCoordinates() {
    const positions = resolvedPositions(overrides) as PositionOverrides;
    localStorage.setItem(POSITION_KEY, JSON.stringify(positions));
    onChange(positions);

    try {
      await navigator.clipboard.writeText(JSON.stringify(positions, null, 2));
    } catch {
      // Saving the defaults should still work when clipboard access is blocked.
    }
    try {
      const response = await fetch("/api/hotspots", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ positions }),
      });
      if (!response.ok) throw new Error("Save failed");
      setSaveFailed(false);
    } catch {
      setSaveFailed(true);
    }
    setCopied(true);
  }

  function resetPositions() {
    const next = emptyPositionOverrides();
    localStorage.removeItem(POSITION_KEY);
    onChange(next);
    setCopied(false);
    setSaveFailed(false);
  }

  return (
    <main className="admin-shell">
      <header className="admin-header">
        <div>
          <p>QUANZHOU HOTSPOT ADMIN</p>
          <h1>热点校准台</h1>
          <span>选择物品，再直接点击画面中它的中心位置。坐标会自动保存。</span>
        </div>
        <button className="admin-back" onClick={onClose}>
          返回游戏 →
        </button>
      </header>

      <section className="admin-panel">
        <nav className="admin-spot-tabs" aria-label="选择地点">
          {spots.map((entry) => (
            <button
              key={entry.id}
              className={entry.id === spotId ? "active" : ""}
              onClick={() => chooseSpot(entry.id)}
            >
              <span>{entry.icon}</span>
              {entry.name}
            </button>
          ))}
        </nav>

        <div className="admin-item-row">
          <div>
            <small>正在调整</small>
            <strong>{selectedItem.name}</strong>
          </div>
          <div className="admin-item-buttons">
            {items.map((item, index) => (
              <button
                key={item.id}
                className={item.id === selectedItem.id ? "active" : ""}
                onClick={() => setSelectedItemId(item.id)}
              >
                <span>{index + 1}</span>
                {item.name}
              </button>
            ))}
          </div>
          <output>
            X {selectedItem.x.toFixed(1)} · Y {selectedItem.y.toFixed(1)}
          </output>
        </div>

        <div
          className="admin-stage"
          onClick={placeHotspot}
          role="application"
          aria-label={`点击校准${selectedItem.name}的位置`}
        >
          <img src={spot.scene} alt={`${spot.name}校准画面`} />
          {items.map((item, index) => (
            <span
              key={item.id}
              className={`admin-pin ${item.id === selectedItem.id ? "active" : ""}`}
              style={{ left: `${item.x}%`, top: `${item.y}%` }}
            >
              <b>{index + 1}</b>
              <i>{item.name}</i>
            </span>
          ))}
          <div className="admin-crosshair" aria-hidden="true">
            点击物品中心
          </div>
        </div>

        <footer className="admin-footer">
          <p>
            <b>调整时自动保存到当前浏览器</b>
            点击“复制全部坐标并设为默认”后，校准结果也会保存为以后打开游戏时使用的默认位置。
          </p>
          <div>
            <button className="admin-reset" onClick={resetPositions}>
              恢复默认坐标
            </button>
            <button className="admin-copy" onClick={copyCoordinates}>
              {copied
                ? saveFailed
                  ? "✓ 已复制（仅保存到当前浏览器）"
                  : "✓ 已复制并设为默认坐标"
                : "复制全部坐标并设为默认"}
            </button>
          </div>
        </footer>
      </section>
    </main>
  );
}
