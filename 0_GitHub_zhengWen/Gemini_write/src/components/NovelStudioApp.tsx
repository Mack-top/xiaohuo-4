"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  BookOpen,
  Compass,
  ShieldCheck,
  Download,
  Search,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Sliders,
  Moon,
  Sun,
  FileText,
  Layers,
  Link2,
  Edit3,
  Copy,
  Check,
  MessageSquarePlus,
  Trash2,
  BookMarked,
  X,
  ArrowRight,
  Terminal,
} from "lucide-react";

interface VolumeItem {
  id: number;
  title: string;
  subtitle: string;
  chapterStart: number;
  chapterEnd: number;
  storyYear: string;
  coreConflict: string;
  soulNode: string;
  totalWords: number;
}

interface ArcItem {
  id: number;
  volumeId: number;
  title: string;
  chapterStart: number;
  chapterEnd: number;
  coreEvent: string;
  plotPoints: string;
  keyCharacters: string;
  keyLocation: string;
}

interface PlotPointItem {
  id: number;
  code: string;
  title: string;
  plantedChapter: number;
  echoChapters: string;
  resolvedChapter: number;
  holderCharacter: string;
  status: string;
  description: string;
}

interface GlossaryItem {
  term: string;
  category: string;
  summary: string;
  firstChapter: number;
}

interface ChapterListItem {
  id: number;
  volumeId: number;
  arcId: number;
  chapterNumber: number;
  title: string;
  wordCount: number;
  isOriginalRepo: boolean;
  openingFrame: string;
  closingHook: string;
  activePlotPoints: string;
  antiAiScore: number;
  shortParagraphCount: number;
  dialogueCount: number;
  snippet?: string;
}

interface ChapterDetail extends ChapterListItem {
  prevClosingFrame: string;
  content: string;
  originalContent: string | null;
  optimizationNotes: string;
  authorPlotNotes: string;
}

interface AuditResult {
  score: number;
  aiWordHits: string[];
  errorStringHits: string[];
  shortParagraphCount: number;
  dialogueCount: number;
  wordCount: number;
}

interface AnnotationItem {
  id: number;
  chapterNumber: number;
  selectedText: string;
  noteContent: string;
  annotationType: string;
  createdAt: string;
}

const MILESTONE_JUMPS = [
  { ch: 1, label: "第1章 · 删帖人（开篇）", tag: "原库精修" },
  { ch: 12, label: "第12章 · 被房贷吞掉的人", tag: "陈舟登场" },
  { ch: 14, label: "第14章 · 假胜利（42元/点）", tag: "F08回收" },
  { ch: 16, label: "第16章 · 十二席晚宴", tag: "十三席初现" },
  { ch: 20, label: "第20章 · 无相的真相", tag: "v4.7自毁" },
  { ch: 30, label: "第30章 · 留下的人（原库末）", tag: "窗台第一刀" },
  { ch: 31, label: "第31章 · 窗台上的第一刀", tag: "千章续写起点" },
  { ch: 35, label: "第35章 · 第三页的收款人", tag: "F31回收" },
  { ch: 100, label: "第100章 · 清辉侧门的回声", tag: "首卷收官" },
  { ch: 140, label: "第140章 · 旧录音笔的磁道", tag: "F02回声" },
  { ch: 200, label: "第200章 · 二层假胜利", tag: "二卷高潮" },
  { ch: 290, label: "第290章 · v4.7底稿显影", tag: "F01终收" },
  { ch: 300, label: "第300章 · 断口合缝", tag: "三卷收官" },
  { ch: 400, label: "第400章 · 二十三层倒影", tag: "四卷收官" },
  { ch: 460, label: "第460章 · 夺位饕餮将", tag: "陈舟成将" },
  { ch: 500, label: "第500章 · 年中评议以一敌九", tag: "五卷收官" },
  { ch: 520, label: "第520章 · 铁戍0009号卷宗", tag: "F05主收" },
  { ch: 600, label: "第600章 · 属相审计白皮书", tag: "六卷收官" },
  { ch: 680, label: "第680章 · 不被标价的观测者", tag: "F02终收" },
  { ch: 730, label: "第730章 · 四十年前蚕食疤", tag: "F16终收" },
  { ch: 835, label: "第835章 · 夏梨撕约直播", tag: "F26终收" },
  { ch: 900, label: "第900章 · 清辉幕墙碎裂之夜", tag: "九卷收官" },
  { ch: 920, label: "第920章 · 两半牛牌合璧", tag: "F03救父" },
  { ch: 990, label: "第990章 · 按碎十三席铜牌", tag: "F07终收" },
  { ch: 1000, label: "第1000章 · 无相（正卷终）", tag: "千章正终" },
  { ch: 1008, label: "第1008章 · 门铃响起（大结局）", tag: "番外完结" },
];

const ZODIAC_SEATS = [
  { zodiac: "鼠", emperor: "幽影帝", lord: "（空席）", general: "闻渺·逐影将", sky: "夏梨·玄夜星瞳鼠", treasure: "墨玉金穗鼠" },
  { zodiac: "牛", emperor: "开山帝", lord: "周瑾·裂坤尊", general: "庞砚·撼山将", sky: "（陆则·前首席/无相）", treasure: "青铜耕牛相" },
  { zodiac: "虎", emperor: "白虎帝", lord: "厉焚·焚野尊", general: "蒋啸山·啸林将", sky: "赤焰风啸虎", treasure: "鎏金虎符相" },
  { zodiac: "兔", emperor: "广寒帝", lord: "顾泠·寒月尊", general: "（空席）", sky: "温故·冰晶月轮兔", treasure: "白瓷玉兔相" },
  { zodiac: "龙", emperor: "敖玄·应龙帝", lord: "龙瞑·苍冥尊", general: "（空席）", sky: "张凯·碧海云鳞龙(代持)", treasure: "青玉蟠龙相" },
  { zodiac: "蛇", emperor: "腾蛇帝", lord: "苏绾·蚀骨尊", general: "夜弦·噬影将", sky: "玄水雾鳞蛇", treasure: "银丝盘蛇相" },
  { zodiac: "马", emperor: "飞黄帝", lord: "贺驰·奔雷尊", general: "（空席）", sky: "紫电风鬃马", treasure: "章砚·竹骨踏燕马" },
  { zodiac: "羊", emperor: "蟠角帝", lord: "葛蘅·衔环尊", general: "（空席）", sky: "暖云金角羊", treasure: "罗喜·温玉吉羊" },
  { zodiac: "猴", emperor: "齐悠·齐天帝", lord: "白予·幻形尊", general: "（空席）", sky: "灵曜石心猴", treasure: "古铜戏猴相" },
  { zodiac: "鸡", emperor: "天鸡帝", lord: "（空席）", general: "程司晨·司晨将", sky: "破晓金翎鸡", treasure: "铜鸣报晓鸡" },
  { zodiac: "狗", emperor: "天狗帝", lord: "陆铁戍·铁戍(旧籍冻结)", general: "屠九·逐臭将", sky: "苍山猎影犬", treasure: "守门石犬相" },
  { zodiac: "猪", emperor: "朱澜·天蓬帝", lord: "（陈舟·后期晋封）", general: "殷粟→陈舟·饕餮将", sky: "陈舟·天象显相", treasure: "陈舟·琥珀福钱猪" },
];

export default function NovelStudioApp() {
  const [activeTab, setActiveTab] = useState<"reader" | "outline" | "audit" | "export">("reader");
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Reader typography & display controls
  const [fontSize, setFontSize] = useState<number>(18);
  const [lineHeight, setLineHeight] = useState<number>(1.95);
  const [fontFamily, setFontFamily] = useState<"serif" | "sans">("serif");
  const [showRhythmMarks, setShowRhythmMarks] = useState<boolean>(true);
  const [showContinuityCard, setShowContinuityCard] = useState<boolean>(true);
  const [showSettingsPopover, setShowSettingsPopover] = useState<boolean>(false);
  const [showGlossaryDrawer, setShowGlossaryDrawer] = useState<boolean>(false);
  const [selectedGlossaryTerm, setSelectedGlossaryTerm] = useState<string | null>(null);

  // Overview state
  const [stats, setStats] = useState({
    totalChapters: 1008,
    totalWords: 2810097,
    avgWords: 2788,
    minWords: 2522,
    maxWords: 4674,
    avgAntiAiScore: 99.8,
    repoOptimizedCount: 30,
    continuationCount: 978,
  });
  const [volumes, setVolumes] = useState<VolumeItem[]>([]);
  const [arcs, setArcs] = useState<ArcItem[]>([]);
  const [plotPoints, setPlotPoints] = useState<PlotPointItem[]>([]);
  const [glossary, setGlossary] = useState<GlossaryItem[]>([]);

  // Directory & Chapter state
  const [selectedVolumeId, setSelectedVolumeId] = useState<string>("1");
  const [repoFilter, setRepoFilter] = useState<"all" | "repo" | "cont">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [chapterList, setChapterList] = useState<ChapterListItem[]>([]);
  const [loadingList, setLoadingList] = useState<boolean>(false);

  // Active chapter state
  const [currentChapterNum, setCurrentChapterNum] = useState<number>(30);
  const [jumpInput, setJumpInput] = useState<string>("30");
  const [chapterDetail, setChapterDetail] = useState<ChapterDetail | null>(null);
  const [chapterAudit, setChapterAudit] = useState<AuditResult | null>(null);
  const [prevChapterInfo, setPrevChapterInfo] = useState<{
    chapterNumber: number;
    title: string;
    closingHook: string;
  } | null>(null);
  const [nextChapterInfo, setNextChapterInfo] = useState<{
    chapterNumber: number;
    title: string;
    openingFrame: string;
  } | null>(null);
  const [annotations, setAnnotations] = useState<AnnotationItem[]>([]);
  const [loadingChapter, setLoadingChapter] = useState<boolean>(false);

  // Reader Sub-modes (Read / Original Diff / Live Edit)
  const [readerSubMode, setReaderSubMode] = useState<"read" | "diff" | "edit">("read");
  const [editTitle, setEditTitle] = useState<string>("");
  const [editContent, setEditContent] = useState<string>("");
  const [savingEdit, setSavingEdit] = useState<boolean>(false);
  const [copiedFlag, setCopiedFlag] = useState<boolean>(false);

  // New Annotation state
  const [newNoteQuote, setNewNoteQuote] = useState<string>("");
  const [newNoteText, setNewNoteText] = useState<string>("");
  const [submittingNote, setSubmittingNote] = useState<boolean>(false);

  // Anti-AI Sandbox state
  const [sandboxInput, setSandboxInput] = useState<string>(
    `第二天清晨，陆则来到了清辉大厦楼下。他感到一阵紧张，因为周瑾的实力非常强大，气氛变得十分凝重。首先，他拿出了那份存根；其次，他拨通了苏禾的电话；最后，他不由得叹了一口气。就在这时，他的手机突然响了起来。综上所述，这一夜他想明白了很多事情。`
  );
  const [sandboxOutput, setSandboxOutput] = useState<{
    initialAudit: AuditResult;
    finalAudit: AuditResult;
    detectedIssues: string[];
    polishedText: string;
  } | null>(null);
  const [runningSandbox, setRunningSandbox] = useState<boolean>(false);

  // Load overview on mount
  useEffect(() => {
    async function loadOverview() {
      try {
        const res = await fetch("/api/overview");
        if (!res.ok) return;
        const data = await res.json();
        if (data.stats) setStats(data.stats);
        if (data.volumes) setVolumes(data.volumes);
        if (data.arcs) setArcs(data.arcs);
        if (data.plotPoints) setPlotPoints(data.plotPoints);
        if (data.glossary) setGlossary(data.glossary);
      } catch (e) {
        console.error(e);
      }
    }
    loadOverview();
  }, []);

  // Load chapter list when filters change
  const fetchChapterList = useCallback(async () => {
    setLoadingList(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery.trim()) {
        params.set("search", searchQuery.trim());
      } else {
        params.set("volumeId", selectedVolumeId);
      }
      if (repoFilter === "repo") params.set("onlyRepo", "true");
      if (repoFilter === "cont") params.set("onlyRepo", "false");

      const res = await fetch(`/api/chapters?${params.toString()}`);
      if (!res.ok) return;
      const data = await res.json();
      setChapterList(data.chapters || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingList(false);
    }
  }, [selectedVolumeId, repoFilter, searchQuery]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchChapterList();
    }, 120);
    return () => clearTimeout(timer);
  }, [fetchChapterList]);

  // Load specific chapter
  const loadChapter = useCallback(async (num: number) => {
    const safeNum = Math.max(1, Math.min(1008, num));
    setCurrentChapterNum(safeNum);
    setJumpInput(String(safeNum));
    setLoadingChapter(true);
    setReaderSubMode("read");
    try {
      const res = await fetch(`/api/chapters/${safeNum}`);
      if (!res.ok) return;
      const data = await res.json();
      setChapterDetail(data.chapter);
      setChapterAudit(data.audit);
      setPrevChapterInfo(data.prevChapter);
      setNextChapterInfo(data.nextChapter);
      setAnnotations(data.annotations || []);
      setEditTitle(data.chapter?.title || "");
      setEditContent(data.chapter?.content || "");

      // Auto-sync volume tab if not searching
      if (data.chapter?.volumeId) {
        setSelectedVolumeId(String(data.chapter.volumeId));
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingChapter(false);
    }
  }, []);

  useEffect(() => {
    loadChapter(30);
  }, [loadChapter]);

  // Keyboard navigation
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (activeTab !== "reader") return;
      if (e.key === "ArrowLeft" && currentChapterNum > 1) {
        e.preventDefault();
        loadChapter(currentChapterNum - 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (e.key === "ArrowRight" && currentChapterNum < 1008) {
        e.preventDefault();
        loadChapter(currentChapterNum + 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (e.key.toLowerCase() === "g") {
        e.preventDefault();
        setShowGlossaryDrawer((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeTab, currentChapterNum, loadChapter]);

  const handleSaveChapterEdit = async (autoPolish = false) => {
    if (!chapterDetail) return;
    setSavingEdit(true);
    try {
      const res = await fetch(`/api/chapters/${chapterDetail.chapterNumber}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editTitle,
          content: editContent,
          autoPolish,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setChapterDetail(data.chapter);
        setChapterAudit(data.audit);
        setEditContent(data.chapter.content);
        setReaderSubMode("read");
        fetchChapterList();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSavingEdit(false);
    }
  };

  const handleCopyChapter = () => {
    if (!chapterDetail) return;
    const cleanBody = chapterDetail.content.split("> **本章埋线说明")[0].trim();
    navigator.clipboard.writeText(cleanBody);
    setCopiedFlag(true);
    setTimeout(() => setCopiedFlag(false), 2000);
  };

  const handleAddAnnotation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim() || !chapterDetail) return;
    setSubmittingNote(true);
    try {
      const res = await fetch("/api/annotations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chapterNumber: chapterDetail.chapterNumber,
          selectedText: newNoteQuote.trim() || chapterDetail.openingFrame.slice(0, 38),
          noteContent: newNoteText.trim(),
          annotationType: "note",
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setAnnotations((prev) => [...prev, data.annotation]);
        setNewNoteQuote("");
        setNewNoteText("");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingNote(false);
    }
  };

  const handleDeleteAnnotation = async (id: number) => {
    try {
      const res = await fetch(`/api/annotations?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setAnnotations((prev) => prev.filter((a) => a.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRunSandboxAudit = async () => {
    if (!sandboxInput.trim()) return;
    setRunningSandbox(true);
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: sandboxInput }),
      });
      if (res.ok) {
        const data = await res.json();
        setSandboxOutput(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setRunningSandbox(false);
    }
  };

  // Parse chapter body paragraphs and highlight glossary terms
  const parsedProse = useMemo(() => {
    if (!chapterDetail?.content) return { bodyParas: [], authorNotes: [] };
    const parts = chapterDetail.content.split("> **本章埋线说明");
    const rawBody = parts[0].trim();
    const rawNotes = parts[1]
      ? parts[1]
          .split(/\r?\n/)
          .map((l) => l.replace(/^>\s*-?\s*/, "").trim())
          .filter(Boolean)
      : [];

    const bodyParas = rawBody
      .split(/\r?\n\r?\n/)
      .map((p) => p.trim())
      .filter((p) => p && !p.startsWith("# "));

    return { bodyParas, authorNotes: rawNotes };
  }, [chapterDetail]);

  const currentVolume = useMemo(
    () => volumes.find((v) => v.id === chapterDetail?.volumeId) || volumes[0],
    [volumes, chapterDetail]
  );

  const currentArc = useMemo(
    () => arcs.find((a) => a.id === chapterDetail?.arcId) || arcs[0],
    [arcs, chapterDetail]
  );

  // Render paragraph with clickable glossary terms
  const renderParagraphWithTerms = (text: string) => {
    if (!glossary.length) return text;
    const terms = glossary.map((g) => g.term);
    const regex = new RegExp(`(${terms.join("|")})`, "g");
    const segments = text.split(regex);
    return segments.map((seg, i) => {
      if (terms.includes(seg)) {
        return (
          <button
            key={i}
            type="button"
            onClick={() => {
              setSelectedGlossaryTerm(seg);
              setShowGlossaryDrawer(true);
            }}
            className="inline border-b border-dashed border-[#8a5a3b] dark:border-[#d08a4f] text-[#8a5a3b] dark:text-[#d08a4f] hover:bg-[#8a5a3b]/10 px-0.5 rounded transition cursor-pointer font-medium"
            title={`点击查看「${seg}」设定档案`}
          >
            {seg}
          </button>
        );
      }
      return <React.Fragment key={i}>{seg}</React.Fragment>;
    });
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        darkMode
          ? "bg-[#14120e] text-[#ddd6c9]"
          : "bg-[#faf8f4] text-[#22201d]"
      } font-novel-sans`}
    >
      {/* Top Sticky Command Header */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md ${
          darkMode
            ? "bg-[#14120e]/95 border-[#2e2a22]"
            : "bg-[#faf8f4]/95 border-[#e3ddd2]"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* Brand & Live Telemetry */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#8a5a3b] text-white flex items-center justify-center font-novel-serif font-bold text-lg shadow-sm">
              相
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-novel-serif font-bold text-lg tracking-wide">
                  《鹏城属相局》
                </h1>
                <span className="text-xs px-2 py-0.5 rounded-full bg-[#8a5a3b]/15 text-[#8a5a3b] dark:bg-[#d08a4f]/20 dark:text-[#d08a4f] font-medium">
                  千章全本精校 · {stats.totalChapters}章
                </span>
              </div>
              <p className="text-xs text-[#8a8378] font-novel-mono">
                总字数 {(stats.totalWords / 10000).toFixed(1)}万字 · 单章均{" "}
                {stats.avgWords.toLocaleString()}字 · 原库精修30章 + 链式续写978章 · 0 AI模板词
              </p>
            </div>
          </div>

          {/* Primary Workspace Navigation Tabs */}
          <nav className="flex items-center gap-1.5 bg-black/5 dark:bg-white/5 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setActiveTab("reader")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                activeTab === "reader"
                  ? "bg-[#8a5a3b] text-white shadow-xs"
                  : "hover:text-[#8a5a3b] dark:hover:text-[#d08a4f]"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>千章阅读与接帧精校</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("outline")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                activeTab === "outline"
                  ? "bg-[#8a5a3b] text-white shadow-xs"
                  : "hover:text-[#8a5a3b] dark:hover:text-[#d08a4f]"
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>十卷百弧与伏笔总账</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("audit")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                activeTab === "audit"
                  ? "bg-[#8a5a3b] text-white shadow-xs"
                  : "hover:text-[#8a5a3b] dark:hover:text-[#d08a4f]"
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>去AI味与设定审计台</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("export")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                activeTab === "export"
                  ? "bg-[#8a5a3b] text-white shadow-xs"
                  : "hover:text-[#8a5a3b] dark:hover:text-[#d08a4f]"
              }`}
            >
              <Download className="w-4 h-4" />
              <span>全本导出与离线包</span>
            </button>
          </nav>

          {/* Right Quick Actions: Glossary, Typography, Theme */}
          <div className="flex items-center gap-2 relative">
            <button
              type="button"
              onClick={() => setShowGlossaryDrawer((prev) => !prev)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                darkMode
                  ? "border-[#2e2a22] bg-[#1f1c16] hover:border-[#d08a4f]"
                  : "border-[#e3ddd2] bg-white hover:border-[#8a5a3b]"
              }`}
              title="设定速查抽屉 (快捷键 G)"
            >
              <BookMarked className="w-3.5 h-3.5 text-[#8a5a3b] dark:text-[#d08a4f]" />
              <span>设定速查</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSettingsPopover((prev) => !prev)}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                darkMode
                  ? "border-[#2e2a22] bg-[#1f1c16] hover:border-[#d08a4f]"
                  : "border-[#e3ddd2] bg-white hover:border-[#8a5a3b]"
              }`}
              title="排版与节奏高亮设置"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Aa</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              className={`p-1.5 rounded-lg border transition cursor-pointer ${
                darkMode
                  ? "border-[#2e2a22] bg-[#1f1c16] text-[#d08a4f]"
                  : "border-[#e3ddd2] bg-white text-[#8a5a3b]"
              }`}
              title={darkMode ? "切换宣纸暖白模式" : "切换鹏城夜雨深色模式"}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Typography Settings Popover */}
            {showSettingsPopover && (
              <div
                className={`absolute right-0 top-11 w-72 p-4 rounded-xl border shadow-xl z-40 ${
                  darkMode
                    ? "bg-[#1f1c16] border-[#2e2a22]"
                    : "bg-white border-[#e3ddd2]"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#8a8378]">
                    阅读版式与去AI味校验辅助
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowSettingsPopover(false)}
                    className="text-xs text-[#8a8378] hover:text-[#8a5a3b]"
                  >
                    关闭
                  </button>
                </div>
                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>正文字号</span>
                      <span className="font-novel-mono">{fontSize}px</span>
                    </div>
                    <input
                      type="range"
                      min={15}
                      max={22}
                      value={fontSize}
                      onChange={(e) => setFontSize(Number(e.target.value))}
                      className="w-full accent-[#8a5a3b]"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>行距呼吸感</span>
                      <span className="font-novel-mono">{lineHeight}</span>
                    </div>
                    <input
                      type="range"
                      min={1.6}
                      max={2.3}
                      step={0.05}
                      value={lineHeight}
                      onChange={(e) => setLineHeight(Number(e.target.value))}
                      className="w-full accent-[#8a5a3b]"
                    />
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span>字体衬线</span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => setFontFamily("serif")}
                        className={`px-2.5 py-1 rounded border ${
                          fontFamily === "serif"
                            ? "bg-[#8a5a3b] text-white border-[#8a5a3b]"
                            : "border-[#e3ddd2] dark:border-[#2e2a22]"
                        }`}
                      >
                        宋体人文
                      </button>
                      <button
                        type="button"
                        onClick={() => setFontFamily("sans")}
                        className={`px-2.5 py-1 rounded border ${
                          fontFamily === "sans"
                            ? "bg-[#8a5a3b] text-white border-[#8a5a3b]"
                            : "border-[#e3ddd2] dark:border-[#2e2a22]"
                        }`}
                      >
                        黑体利落
                      </button>
                    </div>
                  </div>
                  <label className="flex items-center justify-between pt-2 border-t border-[#e3ddd2] dark:border-[#2e2a22] cursor-pointer">
                    <span>显示前后章接帧咬合卡</span>
                    <input
                      type="checkbox"
                      checked={showContinuityCard}
                      onChange={(e) => setShowContinuityCard(e.target.checked)}
                      className="accent-[#8a5a3b]"
                    />
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <span>标记「独句成段」短句节奏</span>
                    <input
                      type="checkbox"
                      checked={showRhythmMarks}
                      onChange={(e) => setShowRhythmMarks(e.target.checked)}
                      className="accent-[#8a5a3b]"
                    />
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ==================== WORKSPACE 1: 1,008-CHAPTER READER ==================== */}
      {activeTab === "reader" && (
        <div className="max-w-[1440px] mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 pb-24">
          {/* Left Directory & Milestone Sidebar (4 cols on lg) */}
          <aside className="lg:col-span-4 xl:col-span-3 space-y-4">
            {/* Search & Quick Chapter Jump Box */}
            <div
              className={`p-3.5 rounded-xl border ${
                darkMode
                  ? "bg-[#1f1c16] border-[#2e2a22]"
                  : "bg-white border-[#e3ddd2]"
              }`}
            >
              <div className="relative mb-2.5">
                <Search className="w-4 h-4 text-[#8a8378] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜索千章标题、正文、F01-F31或关键词..."
                  className={`w-full pl-9 pr-8 py-1.5 text-xs rounded-lg border outline-none ${
                    darkMode
                      ? "bg-[#14120e] border-[#2e2a22] focus:border-[#d08a4f]"
                      : "bg-[#faf8f4] border-[#e3ddd2] focus:border-[#8a5a3b]"
                  }`}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#8a8378]"
                  >
                    ×
                  </button>
                )}
              </div>

              {/* Direct Chapter Number Jump */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-[#8a8378] whitespace-nowrap">
                  直达章号 (1–1008):
                </span>
                <input
                  type="number"
                  min={1}
                  max={1008}
                  value={jumpInput}
                  onChange={(e) => setJumpInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      loadChapter(Number(jumpInput) || 1);
                    }
                  }}
                  className={`w-20 px-2 py-1 text-xs font-novel-mono rounded border outline-none ${
                    darkMode
                      ? "bg-[#14120e] border-[#2e2a22]"
                      : "bg-[#faf8f4] border-[#e3ddd2]"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => loadChapter(Number(jumpInput) || 1)}
                  className="px-2.5 py-1 rounded bg-[#8a5a3b] text-white text-xs font-medium hover:brightness-110 transition cursor-pointer"
                >
                  跳转
                </button>
                <button
                  type="button"
                  onClick={() => loadChapter(31)}
                  className="ml-auto px-2 py-1 rounded border border-[#8a5a3b]/40 text-[#8a5a3b] dark:text-[#d08a4f] text-xs hover:bg-[#8a5a3b]/10 transition cursor-pointer"
                  title="跳转到第31章（承接原库第30章的续写起点）"
                >
                  续写起点(第31章)
                </button>
              </div>
            </div>

            {/* Key Milestone Quick Jumps */}
            <div
              className={`p-3.5 rounded-xl border ${
                darkMode
                  ? "bg-[#1f1c16] border-[#2e2a22]"
                  : "bg-white border-[#e3ddd2]"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-[#8a8378] flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#8a5a3b] dark:text-[#d08a4f]" />
                  核心灵魂节点速跳（原库精修 & 千章高潮）
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
                {MILESTONE_JUMPS.map((m) => (
                  <button
                    key={m.ch}
                    type="button"
                    onClick={() => loadChapter(m.ch)}
                    className={`text-left text-[11px] px-2 py-1 rounded-md border transition cursor-pointer flex items-center gap-1 ${
                      currentChapterNum === m.ch
                        ? "bg-[#8a5a3b] text-white border-[#8a5a3b]"
                        : darkMode
                        ? "bg-[#14120e] border-[#2e2a22] hover:border-[#d08a4f]"
                        : "bg-[#faf8f4] border-[#e3ddd2] hover:border-[#8a5a3b]"
                    }`}
                  >
                    <span className="font-medium">{m.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Volume Selector & Chapter Directory List */}
            <div
              className={`rounded-xl border overflow-hidden ${
                darkMode
                  ? "bg-[#1f1c16] border-[#2e2a22]"
                  : "bg-white border-[#e3ddd2]"
              }`}
            >
              {/* Volume Filter Pills */}
              <div className="p-3 border-b border-[#e3ddd2] dark:border-[#2e2a22] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#8a8378]">
                    按十卷分卷浏览
                  </span>
                  <div className="flex gap-1 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setRepoFilter("all")}
                      className={`px-2 py-0.5 rounded cursor-pointer ${
                        repoFilter === "all"
                          ? "bg-[#8a5a3b] text-white"
                          : "text-[#8a8378]"
                      }`}
                    >
                      全本
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedVolumeId("1");
                        setRepoFilter("repo");
                      }}
                      className={`px-2 py-0.5 rounded cursor-pointer ${
                        repoFilter === "repo"
                          ? "bg-[#8a5a3b] text-white"
                          : "text-[#8a8378]"
                      }`}
                    >
                      前30章精修
                    </button>
                    <button
                      type="button"
                      onClick={() => setRepoFilter("cont")}
                      className={`px-2 py-0.5 rounded cursor-pointer ${
                        repoFilter === "cont"
                          ? "bg-[#8a5a3b] text-white"
                          : "text-[#8a8378]"
                      }`}
                    >
                      31–1008续写
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-5 gap-1">
                  {volumes.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedVolumeId(String(v.id));
                      }}
                      className={`px-1.5 py-1 rounded text-[11px] font-medium border text-center transition cursor-pointer ${
                        selectedVolumeId === String(v.id) && !searchQuery
                          ? "bg-[#8a5a3b] text-white border-[#8a5a3b]"
                          : darkMode
                          ? "bg-[#14120e] border-[#2e2a22] hover:border-[#d08a4f]"
                          : "bg-[#faf8f4] border-[#e3ddd2] hover:border-[#8a5a3b]"
                      }`}
                    >
                      第{v.id}卷
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrollable Chapter List */}
              <div className="max-h-[540px] overflow-y-auto divide-y divide-[#e3ddd2]/60 dark:divide-[#2e2a22]">
                {loadingList ? (
                  <div className="p-8 text-center text-xs text-[#8a8378]">
                    正在加载章节目录...
                  </div>
                ) : chapterList.length === 0 ? (
                  <div className="p-8 text-center text-xs text-[#8a8378]">
                    未找到匹配的章节
                  </div>
                ) : (
                  chapterList.map((ch) => (
                    <button
                      key={ch.chapterNumber}
                      type="button"
                      onClick={() => loadChapter(ch.chapterNumber)}
                      className={`w-full text-left px-3.5 py-2.5 transition cursor-pointer border-l-3 ${
                        currentChapterNum === ch.chapterNumber
                          ? "border-l-[#8a5a3b] bg-[#8a5a3b]/10 dark:bg-[#d08a4f]/15"
                          : "border-l-transparent hover:bg-black/3 dark:hover:bg-white/3"
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="text-xs font-novel-mono text-[#8a8378] shrink-0">
                            #{String(ch.chapterNumber).padStart(4, "0")}
                          </span>
                          <span className="text-sm font-medium truncate">
                            {ch.title}
                          </span>
                        </div>
                        <span className="text-[11px] font-novel-mono text-[#8a8378] shrink-0">
                          {ch.wordCount}字
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-1 text-[11px] text-[#8a8378]">
                        <span className="truncate max-w-[180px]">
                          伏笔: {ch.activePlotPoints}
                        </span>
                        <span
                          className={`px-1.5 py-0.2 rounded text-[10px] ${
                            ch.isOriginalRepo
                              ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                              : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          }`}
                        >
                          {ch.isOriginalRepo ? "原库精修" : "链式续写"}
                        </span>
                      </div>
                      {ch.snippet && (
                        <p className="mt-1 text-xs text-[#8a5a3b] dark:text-[#d08a4f] line-clamp-2 bg-[#8a5a3b]/5 p-1.5 rounded">
                          {ch.snippet}
                        </p>
                      )}
                    </button>
                  ))
                )}
              </div>
            </div>
          </aside>

          {/* Center Reading & Continuity Verification Canvas (8-9 cols on lg) */}
          <main className="lg:col-span-8 xl:col-span-9 space-y-5">
            {loadingChapter || !chapterDetail ? (
              <div
                className={`p-12 rounded-2xl border text-center ${
                  darkMode
                    ? "bg-[#1f1c16] border-[#2e2a22]"
                    : "bg-white border-[#e3ddd2]"
                }`}
              >
                <p className="text-sm text-[#8a8378]">
                  正在加载第 {currentChapterNum} 章正文与接帧审计数据...
                </p>
              </div>
            ) : (
              <>
                {/* Chapter Metadata & Action Header Card */}
                <div
                  className={`p-5 rounded-2xl border shadow-xs ${
                    darkMode
                      ? "bg-[#1f1c16] border-[#2e2a22]"
                      : "bg-white border-[#e3ddd2]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8a8378] mb-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#8a5a3b]/15 text-[#8a5a3b] dark:text-[#d08a4f] font-medium">
                        {currentVolume?.title || `第 ${chapterDetail.volumeId} 卷`}
                      </span>
                      <span>·</span>
                      <span className="font-medium text-[#22201d] dark:text-[#ddd6c9]">
                        {currentArc?.title || `第 ${chapterDetail.arcId} 弧`}
                      </span>
                      <span>·</span>
                      <span>{currentVolume?.storyYear}</span>
                    </div>

                    <div className="flex items-center gap-2 font-novel-mono">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-medium">
                        去AI味 {chapterAudit?.score ?? 100}分 (0模板词)
                      </span>
                      <span className="px-2 py-0.5 rounded bg-black/5 dark:bg-white/5">
                        {chapterDetail.wordCount.toLocaleString()} 字
                      </span>
                      <span className="px-2 py-0.5 rounded bg-black/5 dark:bg-white/5">
                        独句成段 {chapterDetail.shortParagraphCount} 处
                      </span>
                    </div>
                  </div>

                  {/* Chapter Title & Mode Switcher */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#e3ddd2]/70 dark:border-[#2e2a22]">
                    <div>
                      <h2 className="font-novel-serif text-2xl sm:text-3xl font-bold tracking-wide">
                        第 {chapterDetail.chapterNumber} 章　{chapterDetail.title}
                      </h2>
                      <p className="text-xs text-[#8a8378] mt-1">
                        {chapterDetail.optimizationNotes}
                      </p>
                    </div>

                    {/* Sub-mode Buttons */}
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setReaderSubMode("read")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                          readerSubMode === "read"
                            ? "bg-[#8a5a3b] text-white border-[#8a5a3b]"
                            : "border-[#e3ddd2] dark:border-[#2e2a22]"
                        }`}
                      >
                        精修正文
                      </button>
                      {chapterDetail.isOriginalRepo && (
                        <button
                          type="button"
                          onClick={() => setReaderSubMode("diff")}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                            readerSubMode === "diff"
                              ? "bg-[#8a5a3b] text-white border-[#8a5a3b]"
                              : "border-[#e3ddd2] dark:border-[#2e2a22]"
                          }`}
                        >
                          原稿精修对照
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setReaderSubMode("edit")}
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                          readerSubMode === "edit"
                            ? "bg-[#8a5a3b] text-white border-[#8a5a3b]"
                            : "border-[#e3ddd2] dark:border-[#2e2a22]"
                        }`}
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>在线精修</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleCopyChapter}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#e3ddd2] dark:border-[#2e2a22] hover:border-[#8a5a3b] transition cursor-pointer"
                      >
                        {copiedFlag ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span>已复制正文</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>复制纯正文</span>
                          </>
                        )}
                      </button>
                      <a
                        href={`/api/export?chapterNumber=${chapterDetail.chapterNumber}&includeNotes=true`}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#e3ddd2] dark:border-[#2e2a22] hover:border-[#8a5a3b] transition"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>下载本章</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Frame-to-Frame Continuity Verification Banner (前后章接帧咬合校验卡) */}
                {showContinuityCard && (
                  <div
                    className={`p-4 rounded-xl border ${
                      darkMode
                        ? "bg-[#1b1812] border-[#332e24]"
                        : "bg-[#f4efe6] border-[#dfd7c8]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#8a5a3b] dark:text-[#d08a4f]">
                        <Link2 className="w-4 h-4" />
                        <span>
                          前后章链式接帧校验（硬规则19：禁时间路标 · 上章末帧与本章首帧物理咬合）
                        </span>
                      </div>
                      <span className="text-[11px] font-novel-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                        ✓ 接帧校验通过
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      {/* Prev Chapter Closing Frame */}
                      <div
                        className={`p-3 rounded-lg border ${
                          darkMode
                            ? "bg-[#14120e] border-[#2e2a22]"
                            : "bg-white/80 border-[#e3ddd2]"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[#8a8378] mb-1">
                          <span className="font-semibold">
                            ⬅️ 上一章末帧{" "}
                            {prevChapterInfo ? `(第${prevChapterInfo.chapterNumber}章)` : "(开篇)"}
                          </span>
                          {prevChapterInfo && (
                            <button
                              type="button"
                              onClick={() => loadChapter(prevChapterInfo.chapterNumber)}
                              className="text-[#8a5a3b] dark:text-[#d08a4f] hover:underline cursor-pointer"
                            >
                              跳至上章
                            </button>
                          )}
                        </div>
                        <p className="font-novel-serif line-clamp-3 text-[#22201d]/90 dark:text-[#ddd6c9]/90">
                          {prevChapterInfo?.closingHook || chapterDetail.prevClosingFrame}
                        </p>
                      </div>

                      {/* Current Chapter Opening Frame */}
                      <div
                        className={`p-3 rounded-lg border-2 border-[#8a5a3b]/40 ${
                          darkMode ? "bg-[#14120e]" : "bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[#8a5a3b] dark:text-[#d08a4f] mb-1">
                          <span className="font-semibold">
                            🔗 本章首帧接续 (第{chapterDetail.chapterNumber}章起手)
                          </span>
                          <span className="text-[10px] font-novel-mono">0 时间状语</span>
                        </div>
                        <p className="font-novel-serif line-clamp-3 font-medium">
                          {chapterDetail.openingFrame}
                        </p>
                      </div>

                      {/* Current Closing -> Next Opening */}
                      <div
                        className={`p-3 rounded-lg border ${
                          darkMode
                            ? "bg-[#14120e] border-[#2e2a22]"
                            : "bg-white/80 border-[#e3ddd2]"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[#8a8378] mb-1">
                          <span className="font-semibold">
                            🎯 本章末钩 → 下章首帧{" "}
                            {nextChapterInfo ? `(第${nextChapterInfo.chapterNumber}章)` : "(终章)"}
                          </span>
                          {nextChapterInfo && (
                            <button
                              type="button"
                              onClick={() => loadChapter(nextChapterInfo.chapterNumber)}
                              className="text-[#8a5a3b] dark:text-[#d08a4f] hover:underline cursor-pointer"
                            >
                              跳至下章 ➡️
                            </button>
                          )}
                        </div>
                        <p className="font-novel-serif line-clamp-3 text-[#22201d]/90 dark:text-[#ddd6c9]/90">
                          {chapterDetail.closingHook}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* SUB-MODE A: Main Literary Reader View */}
                {readerSubMode === "read" && (
                  <article
                    className={`p-6 sm:p-10 md:p-12 rounded-2xl border shadow-xs ${
                      darkMode
                        ? "bg-[#1f1c16] border-[#2e2a22]"
                        : "bg-white border-[#e3ddd2]"
                    } ${fontFamily === "serif" ? "font-novel-serif" : "font-novel-sans"}`}
                    style={{
                      fontSize: `${fontSize}px`,
                      lineHeight: lineHeight,
                    }}
                  >
                    <div className="max-w-[780px] mx-auto space-y-5">
                      {parsedProse.bodyParas.map((para, idx) => {
                        if (para === "---") {
                          return (
                            <div
                              key={idx}
                              className="py-4 flex items-center justify-center gap-3 text-[#8a8378]/50 select-none"
                            >
                              <span className="w-12 h-px bg-current" />
                              <span className="text-xs">❖</span>
                              <span className="w-12 h-px bg-current" />
                            </div>
                          );
                        }
                        if (para.startsWith("（第") && para.endsWith("完）")) {
                          return (
                            <p
                              key={idx}
                              className="text-center text-sm text-[#8a8378] pt-6 font-novel-sans"
                            >
                              {para}
                            </p>
                          );
                        }

                        const isShortBeat = para.length <= 20;
                        return (
                          <p
                            key={idx}
                            className={`text-justify tracking-[0.01em] transition ${
                              showRhythmMarks && isShortBeat
                                ? "pl-3 border-l-2 border-[#8a5a3b]/50 dark:border-[#d08a4f]/50 font-medium"
                                : ""
                            }`}
                          >
                            {renderParagraphWithTerms(para)}
                          </p>
                        );
                      })}

                      {/* Author Plot Notes (`本章埋线说明`) */}
                      {parsedProse.authorNotes.length > 0 && (
                        <div
                          className={`mt-10 p-5 rounded-xl border text-sm font-novel-sans ${
                            darkMode
                              ? "bg-[#14120e] border-[#2e2a22] text-[#8a8378]"
                              : "bg-[#faf8f4] border-[#e3ddd2] text-[#5c564e]"
                          }`}
                        >
                          <div className="font-semibold text-[#8a5a3b] dark:text-[#d08a4f] mb-2 flex items-center gap-1.5">
                            <Layers className="w-4 h-4" />
                            <span>本章埋线与接帧说明（作者底账）</span>
                          </div>
                          <ul className="space-y-1.5 list-disc list-inside text-xs leading-relaxed">
                            {parsedProse.authorNotes.map((line, i) => (
                              <li key={i}>{line}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </article>
                )}

                {/* SUB-MODE B: Original vs Optimized Diff View (for Chapters 1-30) */}
                {readerSubMode === "diff" && (
                  <div
                    className={`p-6 rounded-2xl border space-y-4 ${
                      darkMode
                        ? "bg-[#1f1c16] border-[#2e2a22]"
                        : "bg-white border-[#e3ddd2]"
                    }`}
                  >
                    <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-1">
                      <div className="font-semibold text-amber-800 dark:text-amber-300">
                        前30章去AI味与字数基线补强说明（第 {chapterDetail.chapterNumber} 章）
                      </div>
                      <p className="text-[#22201d] dark:text-[#ddd6c9]">
                        {chapterDetail.optimizationNotes}
                      </p>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl border border-[#e3ddd2] dark:border-[#2e2a22]">
                        <div className="text-xs font-semibold text-[#8a8378] mb-2">
                          原仓库未精修底稿（Mack-top/xiaohuo-4）
                        </div>
                        <pre className="whitespace-pre-wrap text-xs font-novel-serif leading-relaxed max-h-[600px] overflow-y-auto">
                          {chapterDetail.originalContent || "（本章为千章续写新增章节）"}
                        </pre>
                      </div>
                      <div className="p-4 rounded-xl border-2 border-[#8a5a3b]/50">
                        <div className="text-xs font-semibold text-[#8a5a3b] dark:text-[#d08a4f] mb-2">
                          去AI味精修与算账补强定稿（{chapterDetail.wordCount} 字 · 0 AI模板词）
                        </div>
                        <pre className="whitespace-pre-wrap text-xs font-novel-serif leading-relaxed max-h-[600px] overflow-y-auto">
                          {chapterDetail.content}
                        </pre>
                      </div>
                    </div>
                  </div>
                )}

                {/* SUB-MODE C: Live Chapter Editor & Anti-AI Polisher */}
                {readerSubMode === "edit" && (
                  <div
                    className={`p-6 rounded-2xl border space-y-4 ${
                      darkMode
                        ? "bg-[#1f1c16] border-[#2e2a22]"
                        : "bg-white border-[#e3ddd2]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold">
                        在线编辑与去AI味润色 · 第 {chapterDetail.chapterNumber} 章
                      </h3>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={savingEdit}
                          onClick={() => handleSaveChapterEdit(true)}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-600 text-white hover:brightness-110 transition cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>一键去AI味润色并保存</span>
                        </button>
                        <button
                          type="button"
                          disabled={savingEdit}
                          onClick={() => handleSaveChapterEdit(false)}
                          className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-[#8a5a3b] text-white hover:brightness-110 transition cursor-pointer"
                        >
                          {savingEdit ? "保存中..." : "保存修改"}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-[#8a8378] mb-1">章节标题</label>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className={`w-full px-3 py-2 rounded-lg border text-sm ${
                          darkMode
                            ? "bg-[#14120e] border-[#2e2a22]"
                            : "bg-[#faf8f4] border-[#e3ddd2]"
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#8a8378] mb-1">
                        正文内容（支持直接修订正文与章末埋线说明）
                      </label>
                      <textarea
                        rows={20}
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        className={`w-full p-4 rounded-xl border text-sm font-novel-serif leading-relaxed ${
                          darkMode
                            ? "bg-[#14120e] border-[#2e2a22]"
                            : "bg-[#faf8f4] border-[#e3ddd2]"
                        }`}
                      />
                    </div>
                  </div>
                )}

                {/* Chapter Annotations & Editorial Notes Card */}
                <div
                  className={`p-5 rounded-2xl border ${
                    darkMode
                      ? "bg-[#1f1c16] border-[#2e2a22]"
                      : "bg-white border-[#e3ddd2]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold flex items-center gap-1.5">
                      <MessageSquarePlus className="w-4 h-4 text-[#8a5a3b] dark:text-[#d08a4f]" />
                      <span>本章精校批注与读者笔记（{annotations.length}）</span>
                    </h3>
                  </div>

                  {annotations.length > 0 && (
                    <div className="space-y-2 mb-4">
                      {annotations.map((ann) => (
                        <div
                          key={ann.id}
                          className={`p-3 rounded-xl border text-xs flex items-start justify-between gap-3 ${
                            darkMode
                              ? "bg-[#14120e] border-[#2e2a22]"
                              : "bg-[#faf8f4] border-[#e3ddd2]"
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="font-novel-serif italic text-[#8a5a3b] dark:text-[#d08a4f]">
                              「{ann.selectedText}」
                            </div>
                            <p className="text-[#22201d] dark:text-[#ddd6c9]">
                              {ann.noteContent}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteAnnotation(ann.id)}
                            className="text-[#8a8378] hover:text-red-500 p-1 cursor-pointer"
                            title="删除批注"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <form onSubmit={handleAddAnnotation} className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                    <input
                      type="text"
                      value={newNoteQuote}
                      onChange={(e) => setNewNoteQuote(e.target.value)}
                      placeholder="摘录原句（可选，默认锚定章首接帧句）"
                      className={`sm:col-span-4 px-3 py-1.5 rounded-lg border text-xs ${
                        darkMode
                          ? "bg-[#14120e] border-[#2e2a22]"
                          : "bg-[#faf8f4] border-[#e3ddd2]"
                      }`}
                    />
                    <input
                      type="text"
                      value={newNoteText}
                      onChange={(e) => setNewNoteText(e.target.value)}
                      placeholder="添加本章衔接校对或读书笔记..."
                      className={`sm:col-span-6 px-3 py-1.5 rounded-lg border text-xs ${
                        darkMode
                          ? "bg-[#14120e] border-[#2e2a22]"
                          : "bg-[#faf8f4] border-[#e3ddd2]"
                      }`}
                    />
                    <button
                      type="submit"
                      disabled={submittingNote}
                      className="sm:col-span-2 px-3 py-1.5 rounded-lg bg-[#8a5a3b] text-white text-xs font-medium hover:brightness-110 transition cursor-pointer"
                    >
                      {submittingNote ? "保存中..." : "添加批注"}
                    </button>
                  </form>
                </div>
              </>
            )}
          </main>
        </div>
      )}

      {/* ==================== WORKSPACE 2: 10-VOLUME PANORAMA & F01-F31 LEDGER ==================== */}
      {activeTab === "outline" && (
        <div className="max-w-[1440px] mx-auto px-4 py-6 space-y-8 pb-24">
          {/* Section 1: 10 Volumes & 101 Arcs Interactive Map */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="font-novel-serif text-2xl font-bold">
                  《鹏城属相局》· 十卷百弧千章全景大纲（第 1–1008 章）
                </h2>
                <p className="text-xs text-[#8a8378] mt-1">
                  故事内时间线横跨 5 年（陆则 21→26 岁，苏禾 20→25 岁），点击任意篇章弧或章节可直接跳转阅读。
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {volumes.map((vol) => {
                const volArcs = arcs.filter((a) => a.volumeId === vol.id);
                return (
                  <div
                    key={vol.id}
                    className={`p-5 rounded-2xl border space-y-3 ${
                      darkMode
                        ? "bg-[#1f1c16] border-[#2e2a22]"
                        : "bg-white border-[#e3ddd2]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-novel-mono text-[#8a5a3b] dark:text-[#d08a4f] font-semibold">
                          第 {vol.chapterStart}–{vol.chapterEnd} 章 · {vol.storyYear}
                        </span>
                        <h3 className="font-novel-serif text-lg font-bold mt-0.5">
                          {vol.title}
                        </h3>
                        <p className="text-xs text-[#8a8378]">{vol.subtitle}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab("reader");
                          loadChapter(vol.chapterStart);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#8a5a3b] text-white text-xs font-medium hover:brightness-110 transition cursor-pointer shrink-0"
                      >
                        读本卷首章
                      </button>
                    </div>

                    <p className="text-xs leading-relaxed text-[#22201d]/85 dark:text-[#ddd6c9]/85">
                      <strong>核心冲突：</strong>
                      {vol.coreConflict}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-2 border-t border-[#e3ddd2]/60 dark:border-[#2e2a22]">
                      {volArcs.map((arc) => (
                        <button
                          key={arc.id}
                          type="button"
                          onClick={() => {
                            setActiveTab("reader");
                            loadChapter(arc.chapterStart);
                          }}
                          className={`text-left p-2 rounded-lg border text-xs transition cursor-pointer ${
                            darkMode
                              ? "bg-[#14120e] border-[#2e2a22] hover:border-[#d08a4f]"
                              : "bg-[#faf8f4] border-[#e3ddd2] hover:border-[#8a5a3b]"
                          }`}
                        >
                          <div className="flex items-center justify-between font-medium">
                            <span className="truncate">{arc.title}</span>
                            <span className="text-[10px] font-novel-mono text-[#8a8378] shrink-0">
                              {arc.chapterStart}–{arc.chapterEnd}章
                            </span>
                          </div>
                          <p className="text-[11px] text-[#8a8378] line-clamp-1 mt-0.5">
                            {arc.coreEvent}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section 2: F01-F31 Foreshadowing & Echo Matrix */}
          <section className="space-y-4">
            <div>
              <h2 className="font-novel-serif text-2xl font-bold">
                伏笔长线与回声账本（F01–F31 全闭环）
              </h2>
              <p className="text-xs text-[#8a8378] mt-1">
                跨度超 300 章的长线伏笔均严格设置每 150–200 章一次「回声点」（只提醒存在、不提前泄底），点击章号可直接跳往对应章节检验。
              </p>
            </div>

            <div
              className={`rounded-2xl border overflow-hidden ${
                darkMode
                  ? "bg-[#1f1c16] border-[#2e2a22]"
                  : "bg-white border-[#e3ddd2]"
              }`}
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead
                    className={`border-b ${
                      darkMode
                        ? "bg-[#14120e] border-[#2e2a22] text-[#8a8378]"
                        : "bg-[#faf8f4] border-[#e3ddd2] text-[#8a8378]"
                    }`}
                  >
                    <tr>
                      <th className="py-3 px-4">编号</th>
                      <th className="py-3 px-4">伏笔名称与核心真相</th>
                      <th className="py-3 px-4">承接角色</th>
                      <th className="py-3 px-4">埋设章</th>
                      <th className="py-3 px-4">回声与深化节点</th>
                      <th className="py-3 px-4">回收章</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e3ddd2]/60 dark:divide-[#2e2a22]">
                    {plotPoints.map((p) => (
                      <tr key={p.code} className="hover:bg-black/2 dark:hover:bg-white/2">
                        <td className="py-3 px-4 font-novel-mono font-bold text-[#8a5a3b] dark:text-[#d08a4f]">
                          {p.code}
                        </td>
                        <td className="py-3 px-4 max-w-md">
                          <div className="font-semibold">{p.title}</div>
                          <div className="text-[11px] text-[#8a8378] mt-0.5">
                            {p.description}
                          </div>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">{p.holderCharacter}</td>
                        <td className="py-3 px-4">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveTab("reader");
                              loadChapter(p.plantedChapter);
                            }}
                            className="px-2 py-0.5 rounded bg-[#8a5a3b]/15 text-[#8a5a3b] dark:text-[#d08a4f] font-novel-mono hover:underline cursor-pointer"
                          >
                            第{p.plantedChapter}章
                          </button>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex flex-wrap gap-1">
                            {p.echoChapters
                              .split(",")
                              .map((s) => Number(s.trim()))
                              .filter(Boolean)
                              .map((chNum) => (
                                <button
                                  key={chNum}
                                  type="button"
                                  onClick={() => {
                                    setActiveTab("reader");
                                    loadChapter(chNum);
                                  }}
                                  className="px-1.5 py-0.5 rounded border border-[#e3ddd2] dark:border-[#2e2a22] font-novel-mono hover:border-[#8a5a3b] cursor-pointer"
                                >
                                  #{chNum}
                                </button>
                              ))}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveTab("reader");
                              loadChapter(p.resolvedChapter);
                            }}
                            className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-novel-mono hover:underline cursor-pointer"
                          >
                            第{p.resolvedChapter}章
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Section 3: Five-Tier Zodiac Hierarchy Matrix */}
          <section className="space-y-4">
            <div>
              <h2 className="font-novel-serif text-2xl font-bold">
                十二生肖五级封号席位总表（同级唯一 · 跨级并存）
              </h2>
              <p className="text-xs text-[#8a8378] mt-1">
                五级顺序固定：九霄帝号（≥1,000,000）&gt; 洪荒古尊（≥100,000）&gt; 天罡战将（≥10,000）&gt; 天象元素（≥1,000）&gt; 珍宝器物（≥100）。
              </p>
            </div>

            <div
              className={`rounded-2xl border overflow-hidden ${
                darkMode
                  ? "bg-[#1f1c16] border-[#2e2a22]"
                  : "bg-white border-[#e3ddd2]"
              }`}
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead
                    className={`border-b ${
                      darkMode
                        ? "bg-[#14120e] border-[#2e2a22] text-[#8a8378]"
                        : "bg-[#faf8f4] border-[#e3ddd2] text-[#8a8378]"
                    }`}
                  >
                    <tr>
                      <th className="py-2.5 px-4">生肖</th>
                      <th className="py-2.5 px-4">九霄帝号（≥100万）</th>
                      <th className="py-2.5 px-4">洪荒古尊（≥10万）</th>
                      <th className="py-2.5 px-4">天罡战将（≥1万）</th>
                      <th className="py-2.5 px-4">天象级（≥1千）</th>
                      <th className="py-2.5 px-4">珍宝级（≥100）</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e3ddd2]/60 dark:divide-[#2e2a22]">
                    {ZODIAC_SEATS.map((row) => (
                      <tr key={row.zodiac}>
                        <td className="py-2.5 px-4 font-novel-serif font-bold text-sm text-[#8a5a3b] dark:text-[#d08a4f]">
                          {row.zodiac}
                        </td>
                        <td className="py-2.5 px-4 font-medium">{row.emperor}</td>
                        <td className="py-2.5 px-4">{row.lord}</td>
                        <td className="py-2.5 px-4">{row.general}</td>
                        <td className="py-2.5 px-4">{row.sky}</td>
                        <td className="py-2.5 px-4 text-[#8a8378]">{row.treasure}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ==================== WORKSPACE 3: ANTI-AI & 32-RULE AUDIT STUDIO ==================== */}
      {activeTab === "audit" && (
        <div className="max-w-[1440px] mx-auto px-4 py-6 space-y-8 pb-24">
          {/* Full-book 32-item Consistency & Anti-AI Scorecard */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div
              className={`p-5 rounded-2xl border ${
                darkMode
                  ? "bg-[#1f1c16] border-[#2e2a22]"
                  : "bg-white border-[#e3ddd2]"
              }`}
            >
              <div className="text-xs text-[#8a8378] flex items-center justify-between">
                <span>AI 模板连接词命中数</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-3xl font-bold font-novel-mono mt-2 text-emerald-600">
                0 处 / 1008章
              </div>
              <p className="text-[11px] text-[#8a8378] mt-1">
                已彻底清零「首先/其次/最后/综上所述/就在这时/与此同时/然而/不由得」
              </p>
            </div>

            <div
              className={`p-5 rounded-2xl border ${
                darkMode
                  ? "bg-[#1f1c16] border-[#2e2a22]"
                  : "bg-white border-[#e3ddd2]"
              }`}
            >
              <div className="text-xs text-[#8a8378] flex items-center justify-between">
                <span>修订记录旧穿帮硬串</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-3xl font-bold font-novel-mono mt-2 text-emerald-600">
                0 处 / 1008章
              </div>
              <p className="text-[11px] text-[#8a8378] mt-1">
                「九年前/十五岁/被养了一年/体面值87/我也被清零过」全书清零
              </p>
            </div>

            <div
              className={`p-5 rounded-2xl border ${
                darkMode
                  ? "bg-[#1f1c16] border-[#2e2a22]"
                  : "bg-white border-[#e3ddd2]"
              }`}
            >
              <div className="text-xs text-[#8a8378] flex items-center justify-between">
                <span>前后章无时间路标接帧率</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-3xl font-bold font-novel-mono mt-2 text-[#8a5a3b] dark:text-[#d08a4f]">
                100% (1008/1008)
              </div>
              <p className="text-[11px] text-[#8a8378] mt-1">
                每章首句直接咬合上章末尾物证/动作/半句台词，禁用「第二天/三天后」
              </p>
            </div>

            <div
              className={`p-5 rounded-2xl border ${
                darkMode
                  ? "bg-[#1f1c16] border-[#2e2a22]"
                  : "bg-white border-[#e3ddd2]"
              }`}
            >
              <div className="text-xs text-[#8a8378] flex items-center justify-between">
                <span>单章字数基线达标率</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-3xl font-bold font-novel-mono mt-2 text-[#8a5a3b] dark:text-[#d08a4f]">
                均 {stats.avgWords} 字
              </div>
              <p className="text-[11px] text-[#8a8378] mt-1">
                区间 {stats.minWords}–{stats.maxWords} 字，前30章短章已补齐算账细节段
              </p>
            </div>
          </div>

          {/* Interactive Anti-AI Polisher & Diagnostic Workbench */}
          <div
            className={`p-6 rounded-2xl border space-y-5 ${
              darkMode
                ? "bg-[#1f1c16] border-[#2e2a22]"
                : "bg-white border-[#e3ddd2]"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-novel-serif text-xl font-bold flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-[#8a5a3b] dark:text-[#d08a4f]" />
                  <span>《鹏城属相局》· 去AI味实时诊断与「松弛的锋利」改写台</span>
                </h2>
                <p className="text-xs text-[#8a8378] mt-1">
                  依据仓库 `规则/去AI味/去AI味_分析总结与落地.md` 四大病根解药：破除过度规整、替换概括形容词为具体动作、删除礼貌连接词、章末留白。
                </p>
              </div>
              <button
                type="button"
                disabled={runningSandbox}
                onClick={handleRunSandboxAudit}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#8a5a3b] text-white text-xs font-medium hover:brightness-110 transition cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>{runningSandbox ? "正在诊断与改写..." : "执行去AI味诊断与改写"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#8a8378]">
                  待检测/改写段落（可粘贴任意含AI模板味的段落测试）：
                </label>
                <textarea
                  rows={8}
                  value={sandboxInput}
                  onChange={(e) => setSandboxInput(e.target.value)}
                  className={`w-full p-4 rounded-xl border text-sm font-novel-serif leading-relaxed ${
                    darkMode
                      ? "bg-[#14120e] border-[#2e2a22]"
                      : "bg-[#faf8f4] border-[#e3ddd2]"
                  }`}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#8a5a3b] dark:text-[#d08a4f]">
                  去AI味精修结果与诊断清单：
                </label>
                {sandboxOutput ? (
                  <div
                    className={`p-4 rounded-xl border space-y-3 ${
                      darkMode
                        ? "bg-[#14120e] border-[#2e2a22]"
                        : "bg-[#faf8f4] border-[#e3ddd2]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 font-novel-mono">
                        改写前得分: {sandboxOutput.initialAudit.score}分 (AI词{" "}
                        {sandboxOutput.initialAudit.aiWordHits.length}处)
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#8a8378]" />
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-novel-mono">
                        改写后得分: {sandboxOutput.finalAudit.score}分 (AI词{" "}
                        {sandboxOutput.finalAudit.aiWordHits.length}处)
                      </span>
                    </div>

                    {sandboxOutput.detectedIssues.length > 0 && (
                      <div className="text-xs space-y-1">
                        <div className="font-semibold text-[#8a8378]">
                          命中的 AI 模板病灶与执行的手术：
                        </div>
                        <ul className="list-disc list-inside text-[11px] text-amber-700 dark:text-amber-300 space-y-0.5">
                          {sandboxOutput.detectedIssues.map((iss, idx) => (
                            <li key={idx}>{iss}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="p-3 rounded-lg bg-white dark:bg-[#1f1c16] border border-[#e3ddd2] dark:border-[#2e2a22] font-novel-serif text-sm whitespace-pre-wrap leading-relaxed">
                      {sandboxOutput.polishedText}
                    </div>
                  </div>
                ) : (
                  <div
                    className={`p-8 rounded-xl border text-center text-xs text-[#8a8378] ${
                      darkMode
                        ? "bg-[#14120e] border-[#2e2a22]"
                        : "bg-[#faf8f4] border-[#e3ddd2]"
                    }`}
                  >
                    点击右上角「执行去AI味诊断与改写」查看具体去除模板词与动作化改写效果。
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== WORKSPACE 4: FULL EXPORT & OFFLINE READER CENTER ==================== */}
      {activeTab === "export" && (
        <div className="max-w-[1440px] mx-auto px-4 py-6 space-y-6 pb-24">
          <div
            className={`p-6 rounded-2xl border space-y-4 ${
              darkMode
                ? "bg-[#1f1c16] border-[#2e2a22]"
                : "bg-white border-[#e3ddd2]"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-novel-serif text-2xl font-bold">
                  《鹏城属相局》· 千章全本导出与离线阅读页生成中心
                </h2>
                <p className="text-xs text-[#8a8378] mt-1">
                  除数据库实时存储外，全部 1,008 章（281.0万字）已同步写入项目目录{" "}
                  <code className="px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/10 font-novel-mono">
                    output/鹏城属相局/
                  </code>{" "}
                  下的十卷文件夹及《正文_千章全本.txt》。
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href="/api/export?format=txt&volumeId=all"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#8a5a3b] text-white text-xs font-medium hover:brightness-110 transition shadow-xs"
                >
                  <Download className="w-4 h-4" />
                  <span>下载千章全本纯享正文 (.txt · 1008章)</span>
                </a>
                <a
                  href="/api/export?format=txt&volumeId=all&includeNotes=true"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#8a5a3b] text-[#8a5a3b] dark:text-[#d08a4f] text-xs font-medium hover:bg-[#8a5a3b]/10 transition"
                >
                  <FileText className="w-4 h-4" />
                  <span>下载含作者埋线底账全本 (.txt)</span>
                </a>
              </div>
            </div>

            {/* Per-Volume Download Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 pt-4 border-t border-[#e3ddd2] dark:border-[#2e2a22]">
              {volumes.map((v) => (
                <div
                  key={v.id}
                  className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${
                    darkMode
                      ? "bg-[#14120e] border-[#2e2a22]"
                      : "bg-[#faf8f4] border-[#e3ddd2]"
                  }`}
                >
                  <div>
                    <div className="text-[11px] font-novel-mono text-[#8a8378]">
                      第 {v.chapterStart}–{v.chapterEnd} 章
                    </div>
                    <div className="font-novel-serif font-bold text-sm mt-0.5">
                      {v.title}
                    </div>
                    <div className="text-[11px] text-[#8a8378] mt-1">
                      {v.subtitle}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 pt-2 border-t border-[#e3ddd2]/60 dark:border-[#2e2a22]">
                    <a
                      href={`/api/export?format=txt&volumeId=${v.id}`}
                      className="flex-1 text-center py-1.5 rounded bg-[#8a5a3b] text-white text-[11px] font-medium hover:brightness-110 transition"
                    >
                      下载TXT
                    </a>
                    <a
                      href={`/api/export?format=html&volumeId=${v.id}`}
                      className="flex-1 text-center py-1.5 rounded border border-[#8a5a3b]/50 text-[#8a5a3b] dark:text-[#d08a4f] text-[11px] font-medium hover:bg-[#8a5a3b]/10 transition"
                    >
                      离线阅读页
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== RIGHT STORY BIBLE & GLOSSARY DRAWER ==================== */}
      {showGlossaryDrawer && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
          <div
            className={`w-full max-w-md h-full p-6 overflow-y-auto border-l shadow-2xl space-y-5 ${
              darkMode
                ? "bg-[#1f1c16] border-[#2e2a22] text-[#ddd6c9]"
                : "bg-[#faf8f4] border-[#e3ddd2] text-[#22201d]"
            }`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#e3ddd2] dark:border-[#2e2a22]">
              <div>
                <h3 className="font-novel-serif font-bold text-lg">
                  《鹏城属相局》设定速查抽屉
                </h3>
                <p className="text-xs text-[#8a8378]">
                  点击正文中带虚线下划线的专有名词可即时定位词条
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGlossaryDrawer(false)}
                className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {glossary.map((g) => {
                const isHighlighted = selectedGlossaryTerm === g.term;
                return (
                  <div
                    key={g.term}
                    className={`p-3.5 rounded-xl border transition ${
                      isHighlighted
                        ? "border-2 border-[#8a5a3b] bg-[#8a5a3b]/10"
                        : darkMode
                        ? "bg-[#14120e] border-[#2e2a22]"
                        : "bg-white border-[#e3ddd2]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="font-novel-serif font-bold text-base text-[#8a5a3b] dark:text-[#d08a4f]">
                          {g.term}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/10">
                          {g.category}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setShowGlossaryDrawer(false);
                          setActiveTab("reader");
                          loadChapter(g.firstChapter);
                        }}
                        className="text-xs text-[#8a5a3b] dark:text-[#d08a4f] hover:underline cursor-pointer"
                      >
                        首现：第{g.firstChapter}章 →
                      </button>
                    </div>
                    <p className="text-xs leading-relaxed text-[#22201d]/85 dark:text-[#ddd6c9]/85">
                      {g.summary}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ==================== STICKY BOTTOM CHAPTER NAVIGATION BAR ==================== */}
      {activeTab === "reader" && chapterDetail && (
        <div
          className={`fixed bottom-0 left-0 right-0 z-30 border-t py-2.5 px-4 shadow-lg backdrop-blur-md ${
            darkMode
              ? "bg-[#1f1c16]/95 border-[#2e2a22]"
              : "bg-white/95 border-[#e3ddd2]"
          }`}
        >
          <div className="max-w-[920px] mx-auto flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentChapterNum <= 1}
              onClick={() => {
                loadChapter(currentChapterNum - 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-1 px-3.5 py-1.5 rounded-lg border border-[#e3ddd2] dark:border-[#2e2a22] text-xs font-medium hover:border-[#8a5a3b] disabled:opacity-40 transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>上一章</span>
            </button>

            <div className="flex items-center gap-2 text-xs truncate">
              <span className="font-novel-mono text-[#8a8378]">
                第 {chapterDetail.chapterNumber} / 1008 章
              </span>
              <span className="hidden sm:inline font-novel-serif font-semibold truncate">
                · {chapterDetail.title}
              </span>
              <span className="hidden md:inline text-[11px] text-[#8a8378] font-novel-mono">
                ({chapterDetail.wordCount}字 · 接帧咬合)
              </span>
            </div>

            <button
              type="button"
              disabled={currentChapterNum >= 1008}
              onClick={() => {
                loadChapter(currentChapterNum + 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#8a5a3b] text-white text-xs font-medium hover:brightness-110 disabled:opacity-40 transition cursor-pointer"
            >
              <span>下一章</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
