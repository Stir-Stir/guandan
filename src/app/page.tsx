const roadmap = [
  "房间创建与邀请",
  "WebRTC 信令交换",
  "玩家点对点数据通道",
  "掼蛋规则与回合校验",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f3f0e7] text-[#1c1a17]">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-between px-6 py-8 sm:px-10 lg:px-12">
        <nav className="flex items-center justify-between border-b border-[#1c1a17]/15 pb-5">
          <span className="font-mono text-sm uppercase tracking-[0.18em] text-[#665d51]">
            Guandan
          </span>
          <span className="rounded-full border border-[#1c1a17]/20 px-3 py-1 font-mono text-xs text-[#665d51]">
            P2P prototype
          </span>
        </nav>

        <div className="grid flex-1 items-center gap-12 py-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <div className="space-y-5">
              <p className="font-mono text-sm uppercase tracking-[0.2em] text-[#8a3d2d]">
                在线掼蛋
              </p>
              <h1 className="max-w-3xl text-5xl font-semibold leading-[1.04] sm:text-6xl lg:text-7xl">
                先连接玩家，再把牌局交给浏览器。
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-[#5f554a]">
                服务器只负责建房、邀请和 WebRTC 信令。连接建立后，出牌、同步和房间内消息通过点对点数据通道流动。
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                className="inline-flex h-11 items-center justify-center rounded-md bg-[#1c1a17] px-5 text-sm font-medium text-[#fffaf0] transition hover:bg-[#383126]"
                href="https://github.com/Stir-Stir/guandan"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a
                className="inline-flex h-11 items-center justify-center rounded-md border border-[#1c1a17]/20 px-5 text-sm font-medium transition hover:bg-[#e8dfcf]"
                href="#roadmap"
              >
                架构草案
              </a>
            </div>
          </div>

          <div className="border border-[#1c1a17]/15 bg-[#fffaf0] p-5 shadow-[10px_10px_0_#d9c7a3]">
            <div className="grid aspect-[4/5] grid-cols-2 gap-3">
              {["主牌", "队友", "信令", "P2P"].map((label, index) => (
                <div
                  className="flex flex-col justify-between border border-[#1c1a17]/15 bg-[#f7f1e4] p-4"
                  key={label}
                >
                  <span className="font-mono text-xs text-[#8a3d2d]">
                    0{index + 1}
                  </span>
                  <span className="text-2xl font-semibold">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <ol
          className="grid gap-3 border-t border-[#1c1a17]/15 pt-5 sm:grid-cols-2 lg:grid-cols-4"
          id="roadmap"
        >
          {roadmap.map((item, index) => (
            <li className="flex items-center gap-3 text-sm text-[#5f554a]" key={item}>
              <span className="font-mono text-[#8a3d2d]">{index + 1}</span>
              {item}
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
