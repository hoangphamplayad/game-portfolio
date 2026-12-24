/**
 * ============================================================================
 * DANH SÁCH GAME PORTFOLIO — PHẠM XUÂN HOÀNG
 * ============================================================================
 * Hướng dẫn chỉnh sửa:
 * - title      : Tên game
 * - company    : Studio / Công ty ("DCD Games", "Topebox", "Gameloft")
 * - genre      : Thể loại game
 * - downloads  : Lượt tải trên Store (VD: "1M+", "500K+", "100K+"). Để "" nếu là bản Demo.
 * - icon       : Link ảnh icon từ Google Play / App Store (hoặc file trong thư mục assets/icons/)
 * - storeUrl   : Link Google Play / App Store. Nếu có, bấm vào card sẽ mở Store.
 * - youtubeUrl : Link YouTube Demo. Nếu không có storeUrl, bấm vào card sẽ mở YouTube.
 * - highlightEn / highlightVi : Mô tả ngắn 1 dòng (tùy chọn).
 * - featured   : Danh sách ảnh trong assets/featured/. Có trường này thì game hiện ở khu Featured đầu trang.
 * - noRealMoney : true cho game slot, hiện dòng "không cờ bạc tiền thật, có quảng cáo".
 * ============================================================================
 */

window.PORTFOLIO_GAMES = [
  {
    title: "Zolyzo: Vegas Slots",
    company: "DCD Games",
    genre: "Social Casino / Slot",
    downloads: "5K+",
    icon: "https://play-lh.googleusercontent.com/pcsb/AEecphYFucydRjHl5Qcve4ntGofud31cZkO7li4xOho6D7NnMaVZkIubrp7xZHM9tY-YONjbuTdbc4fXIvhFypMA_Joj_xyQ4wk=s0-br30",
    storeUrl: "https://play.google.com/store/apps/details?id=com.zolyzo.vegasslots&gl=us",
    youtubeUrl: "",
    highlightEn: "Team Lead — Modular subgame architecture, CDN zip-pack loading, WebSocket networking & LevelPlay.",
    highlightVi: "Team Lead — Kiến trúc subgame dạng module, tải CDN zip-pack, WebSocket & LevelPlay.",
    noRealMoney: true
  },
  {
    title: "Jackpot Riches - Casino Slots",
    company: "DCD Games",
    genre: "Social Casino / Slot",
    downloads: "100K+",
    icon: "https://play-lh.googleusercontent.com/8xliVQK3mpjzJDxqmWtlzBdkCbsIjqaxMcSvVg6FjlKY7rWiHxZ_HyX7Z4NIT9f51row3o9mAwT_TZmQhQUv=s0-br30",
    storeUrl: "https://play.google.com/store/apps/details?id=com.eg.jackpot.riches.slot&gl=us",
    youtubeUrl: "",
    highlightEn: "Team Lead — Social casino slot platform, server/client sync, CDN optimization & live-ops.",
    highlightVi: "Team Lead — Nền tảng game Social Casino / Slot, đồng bộ client-server, tối ưu CDN & live-ops.",
    noRealMoney: true,
    featured: ["assets/featured/jackpot-riches.jpg"]
  },
  {
    title: "Riches Bingo Jackpot",
    company: "DCD Games",
    genre: "Casual / Bingo",
    downloads: "10K+",
    icon: "https://play-lh.googleusercontent.com/DzjPXyw8xjsXdyoCjRJKEFwS6pGcCX7A7Hfi7wPaZFysXtnhJWSHMEG3e4C4unW5tlsWfYBIbCse4FHUWvGubw=s0-br30",
    storeUrl: "https://play.google.com/store/apps/details?id=game.rbj.riches.bingo.jackpot",
    youtubeUrl: "",
    highlightEn: "Team Lead — Real-time bingo architecture, UI systems & internal SDK integration.",
    highlightVi: "Team Lead — Kiến trúc game Bingo, hệ thống UI và tích hợp SDK nội bộ."
  },
  {
    title: "Heroic Defense",
    company: "DCD Games",
    genre: "Hybrid-Casual / Defense",
    downloads: "100K+",
    icon: "https://play-lh.googleusercontent.com/3CkJhiimRAds-0qQpqLeazLtPCKV--GLG90RNVNDR0il9nOMxZK97wehCknpJqvmUFLkZW198At4ClwcZPXZqys=s0-br30",
    storeUrl: "https://play.google.com/store/apps/details?id=com.hd.heroic.defense",
    youtubeUrl: "",
    highlightEn: "Team Lead — Hybrid-casual tower defense gameplay, optimization & monetization SDKs.",
    highlightVi: "Team Lead — Phát triển game phòng thủ Hybrid-Casual, tối ưu hiệu năng và tích hợp SDK."
  },
  {
    title: "Brawl Hunter",
    company: "DCD Games",
    genre: "Action / Hybrid-Casual",
    downloads: "100K+",
    icon: "https://play-lh.googleusercontent.com/0ctY9s1s5fy31qakjR29qEaWd3gJTs1oZtAWIXKtjgoZpKzJfvoIoaY-SBlircLl6gMBahSZMWuqbU_M-Iz3Z74=s0-br30",
    storeUrl: "https://play.google.com/store/apps/details?id=game.bhr.brawl.hunter",
    youtubeUrl: "",
    highlightEn: "Team Lead — Action hybrid-casual combat, performance tuning & gameplay polish.",
    highlightVi: "Team Lead — Game hành động Hybrid-Casual, tối ưu hiệu năng và cải thiện gameplay.",
    featured: ["assets/featured/brawl-hunter-1.jpg", "assets/featured/brawl-hunter-2.jpg", "assets/featured/brawl-hunter-3.jpg"]
  },
  {
    title: "Cyber Jump",
    company: "DCD Games",
    genre: "Hyper-Casual / Arcade",
    downloads: "50K+",
    icon: "https://play-lh.googleusercontent.com/cZoAec_cfUxP-Tj-_IInCVsWD4kWaDO174RSVZQ-fsb5W3CkTlz7zLWGIbFqZU2B4q7xf5A5KXx_oDTP_zUikA=s0-br30",
    storeUrl: "https://play.google.com/store/apps/details?id=com.cjp.cyber.jump",
    youtubeUrl: "",
    highlightEn: "Hyper-casual arcade title — rapid development, responsive controls & ad monetization.",
    highlightVi: "Game Hyper-Casual Arcade — phát triển nhanh, tối ưu trải nghiệm điều khiển và quảng cáo."
  },
  {
    title: "Electric Connect : Light On",
    company: "DCD Games",
    genre: "Puzzle / Casual",
    downloads: "5K+",
    icon: "https://play-lh.googleusercontent.com/hFLctm1SDgwxy6-PGFgJWHvn1PEuICFpABpZR6mejyyBnmolOa4CTm_-lwF0dS1FTB6MvKpJj18_mUuNwp16gg=s0-br30",
    storeUrl: "https://play.google.com/store/apps/details?id=game.eclo.electricconnect.lighton",
    youtubeUrl: "",
    highlightEn: "Casual puzzle game — level mechanics, clean UI polish & internal SDK integration.",
    highlightVi: "Game giải đố Casual — cơ chế màn chơi, hoàn thiện UI và tích hợp SDK nội bộ."
  },
  {
    title: "Animal Blocks",
    company: "DCD Games",
    genre: "Puzzle / Casual",
    downloads: "100K+",
    icon: "https://play-lh.googleusercontent.com/VsLQ8z_Haf2UDUafoFxYU--RrV55RdduTuy5BdfQW1BZ6By5JROrX153bGiAZatXuT7iokgXAQK_esuvjW5CGDo=s0-br30",
    storeUrl: "https://play.google.com/store/apps/details?id=com.amb.animal.blocks",
    youtubeUrl: "",
    highlightEn: "Casual block puzzle game — gameplay tuning, visual feedback & cross-platform delivery.",
    highlightVi: "Game xếp khối Casual — tinh chỉnh gameplay, hiệu ứng phản hồi và tối ưu phát hành."
  },
  {
    title: "Roll Dice : Business Master",
    company: "DCD Games",
    genre: "Board / Casual",
    downloads: "100K+",
    icon: "https://play-lh.googleusercontent.com/MI_Zi0HLNOL9eWWd7ZhlIVJJK86al_zllUsG-CsiZ5FX6FXPxbmUhEE9917KzadFa0OPCb2BjZWqtVoNMhCPxlo=s0-br30",
    storeUrl: "https://play.google.com/store/apps/details?id=com.games.rolldice.billionaires&hl=en&gl=US",
    youtubeUrl: "",
    highlightEn: "",
    highlightVi: ""
  },
  {
    title: "Gun & Dungeons",
    company: "Topebox",
    genre: "Action Roguelike",
    downloads: "App Store · ★ 4.6",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5a/8c/0b/5a8c0b7b-c272-77cf-0b74-d8b139924d88/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    storeUrl: "https://apps.apple.com/vn/app/gun-dungeons/id1580536707?l=vi",
    youtubeUrl: "",
    highlightEn: "Modular player/weapon systems, Behavior Tree AI, Addressables & custom designer tools.",
    highlightVi: "Hệ thống nhân vật/vũ khí dạng module, AI Behavior Tree, Addressables & công cụ cho Designer.",
    featured: ["assets/featured/gun-dungeons-1.jpg", "assets/featured/gun-dungeons-2.jpg", "assets/featured/gun-dungeons-3.jpg"]
  },
  {
    title: "Titan Hunters",
    company: "Topebox",
    genre: "Action RPG",
    downloads: "App Store · ★ 4.3",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/97/87/e4/9787e42e-c345-e5b2-3087-ec7e0e97fa67/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    storeUrl: "https://apps.apple.com/us/app/titan-hunters/id1448353176?l=vi",
    youtubeUrl: "",
    highlightEn: "Action RPG shooter built with scalable MVC UI architecture.",
    highlightVi: "Game hành động RPG với kiến trúc UI theo mô hình MVC."
  },
  {
    title: "Sky Dancer 2",
    company: "Topebox",
    genre: "Endless Runner",
    downloads: "",
    icon: "https://i.ytimg.com/vi/r-GXyKqmTr0/mqdefault.jpg",
    storeUrl: "",
    youtubeUrl: "https://www.youtube.com/watch?v=r-GXyKqmTr0",
    highlightEn: "Core gameplay features, performance optimization & visual polish.",
    highlightVi: "Tính năng gameplay cốt lõi, tối ưu hiệu năng và hoàn thiện hiệu ứng."
  },
  {
    title: "Daymare Zero",
    company: "Topebox",
    genre: "Action Survival",
    downloads: "",
    icon: "https://i.ytimg.com/vi/8nchhZr0Y4w/mqdefault.jpg",
    storeUrl: "",
    youtubeUrl: "https://www.youtube.com/watch?v=8nchhZr0Y4w",
    highlightEn: "Core combat systems, particle/animation polish & mobile optimization.",
    highlightVi: "Hệ thống chiến đấu cốt lõi, tối ưu mobile và hiệu ứng/animation."
  },
  {
    title: "Politaire",
    company: "Topebox",
    genre: "Casual / Card",
    downloads: "App Store · ★ 4.5",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/fc/07/24/fc0724a2-c3e4-06da-b73e-232ee652861a/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    storeUrl: "https://apps.apple.com/us/app/politaire/id1117343578",
    youtubeUrl: "",
    highlightEn: "Clean modular card gameplay architecture and UI polish.",
    highlightVi: "Kiến trúc game bài gọn gàng dạng module và hoàn thiện UI."
  },
  {
    title: "Thief Rivals",
    company: "Topebox",
    genre: "Arcade / Casual",
    downloads: "",
    icon: "https://i.ytimg.com/vi/hamYCcys6SQ/mqdefault.jpg",
    storeUrl: "",
    youtubeUrl: "https://www.youtube.com/watch?v=hamYCcys6SQ",
    highlightEn: "Shop, gacha, daily missions/rewards, Spine 2D & object pooling.",
    highlightVi: "Hệ thống shop, gacha, nhiệm vụ/phần thưởng ngày, Spine 2D & Object Pooling."
  }
];
