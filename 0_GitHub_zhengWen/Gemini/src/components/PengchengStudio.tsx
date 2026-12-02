"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  BookOpen,
  Sparkles,
  Link2,
  TrendingUp,
  Layers,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Download,
  Copy,
  Check,
  Sliders,
  Plus,
  RefreshCw,
  FileText,
  ShieldCheck,
  Compass,
  Zap,
  Search,
  Eye,
  Edit3,
  GitCompare,
} from "lucide-react";

interface VolumeItem {
  id: number;
  volumeNumber: number;
  volumeCode: string;
  title: string;
  chapterRangeStart: number;
  chapterRangeEnd: number;
  stageType: string;
  coreConflict: string;
  climaxChapter: number;
  climaxSummary: string;
  continuityBridge: string;
  avgWordTarget: number;
  completedChapters: number;
}

interface ChapterItem {
  id: number;
  chapterNumber: number;
  volumeNumber: number;
  title: string;
  legacyAiTitle: string;
  mode: string;
  tensionScore: number;
  pacingTier: string;
  targetWordCount: number;
  actualWordCount: number;
  aiFlavorBefore: number;
  aiFlavorAfter: number;
  prevHookAnchor: string;
  nextHookAnchor: string;
  locationTag: string;
  keyProps: string;
  rawAiDraft: string;
  polishedContent: string;
  deAiTransformNotes: string;
  updatedAt?: string;
}

interface DeAiRuleItem {
  id: number;
  category: string;
  badPattern: string;
  replacementStrategy: string;
  exampleBefore: string;
  exampleAfter: string;
  hitCount: number;
  isActive: boolean;
}

interface StudioStats {
  totalVolumes: number;
  refinedVolumes: number;
  continuedVolumes: number;
  totalPlannedChapters: number;
  storedFullChaptersCount: number;
  avgWordCount: number;
  avgAiBefore: number;
  avgAiAfter: number;
}

export default function PengchengStudio() {
  const [volumes, setVolumes] = useState<VolumeItem[]>([]);
  const [chapters, setChapters] = useState<ChapterItem[]>([]);
  const [deAiRules, setDeAiRules] = useState<DeAiRuleItem[]>([]);
  const [stats, setStats] = useState<StudioStats>({
    totalVolumes: 15,
    refinedVolumes: 10,
    continuedVolumes: 5,
    totalPlannedChapters: 1500,
    storedFullChaptersCount: 13,
    avgWordCount: 2520,
    avgAiBefore: 81,
    avgAiAfter: 3,
  });

  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1001);
  const [activeChapter, setActiveChapter] = useState<ChapterItem | null>(null);
  const [activeVolumeFilter, setActiveVolumeFilter] = useState<
    "all" | "refine" | "continue"
  >("all");
  const [expandedVolume, setExpandedVolume] = useState<number>(11);

  const [readerTab, setReaderTab] = useState<"read" | "diff" | "edit">("read");
  const [paperTheme, setPaperTheme] = useState<"dark" | "parchment">("dark");
  const [loadingChapter, setLoadingChapter] = useState<boolean>(false);
  const [batchLoading, setBatchLoading] = useState<boolean>(false);
  const [savingEdit, setSavingEdit] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Jump input state
  const [jumpInput, setJumpInput] = useState<string>("1001");

  // Editor state
  const [editTitle, setEditTitle] = useState<string>("");
  const [editTension, setEditTension] = useState<number>(65);
  const [editLocation, setEditLocation] = useState<string>("");
  const [editProps, setEditProps] = useState<string>("");
  const [editPrevHook, setEditPrevHook] = useState<string>("");
  const [editNextHook, setEditNextHook] = useState<string>("");
  const [editContent, setEditContent] = useState<string>("");

  // Right rail De-AI sandbox state
  const [rightTab, setRightTab] = useState<"sandbox" | "rules" | "matrix">(
    "sandbox"
  );
  const [sandboxInput, setSandboxInput] = useState<string>(
    "在清辉大厦B3档案室中，空气仿佛在这一刻凝固了。陈舟看着眼前的缺角工牌，嘴角勾起一抹冰冷的弧度，眼神中闪过一丝不易察觉的寒芒。林敬的手指在铁皮柜上敲了三下停两下，陈舟的心率瞬间飙升到一百三。他知道，一场更大的风暴即将来临……"
  );
  const [sandboxOutput, setSandboxOutput] = useState<string>("");
  const [sandboxNotes, setSandboxNotes] = useState<string[]>([]);
  const [sandboxLoading, setSandboxLoading] = useState<boolean>(false);

  // New rule form state
  const [newRulePattern, setNewRulePattern] = useState<string>("");
  const [newRuleStrategy, setNewRuleStrategy] = useState<string>("");
  const [newRuleCategory, setNewRuleCategory] =
    useState<string>("高频AI套话清理");

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3600);
  };

  const fetchStudioOverview = async () => {
    try {
      const res = await fetch("/api/studio");
      if (!res.ok) return;
      const data = await res.json();
      setVolumes(data.volumes || []);
      setChapters(data.chapters || []);
      setDeAiRules(data.deAiRules || []);
      if (data.stats) setStats(data.stats);

      const initialChap =
        (data.chapters || []).find(
          (c: ChapterItem) => c.chapterNumber === selectedChapterNum
        ) || (data.chapters || [])[0];
      if (initialChap && !activeChapter) {
        syncActiveChapterState(initialChap);
      }
    } catch (e) {
      console.error("Failed to fetch studio overview:", e);
    }
  };

  const syncActiveChapterState = (chap: ChapterItem) => {
    setActiveChapter(chap);
    setSelectedChapterNum(chap.chapterNumber);
    setJumpInput(String(chap.chapterNumber));
    setExpandedVolume(chap.volumeNumber);
    setEditTitle(chap.title);
    setEditTension(chap.tensionScore);
    setEditLocation(chap.locationTag);
    setEditProps(chap.keyProps);
    setEditPrevHook(chap.prevHookAnchor);
    setEditNextHook(chap.nextHookAnchor);
    setEditContent(chap.polishedContent);
  };

  useEffect(() => {
    fetchStudioOverview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadOrSynthesizeChapter = async (chapNum: number) => {
    const safeNum = Math.max(1, Math.min(1500, chapNum));
    setLoadingChapter(true);
    try {
      const res = await fetch(`/api/chapters/${safeNum}`);
      if (!res.ok) throw new Error("Failed to load chapter");
      const data = await res.json();
      if (data.chapter) {
        syncActiveChapterState(data.chapter);
        // Merge into local chapters list if newly synthesized
        setChapters((prev) => {
          const exists = prev.some(
            (c) => c.chapterNumber === data.chapter.chapterNumber
          );
          if (exists) {
            return prev.map((c) =>
              c.chapterNumber === data.chapter.chapterNumber ? data.chapter : c
            );
          }
          return [...prev, data.chapter].sort(
            (a, b) => a.chapterNumber - b.chapterNumber
          );
        });
      }
    } catch (e) {
      console.error(e);
      showToast("读取章节失败，请稍后重试");
    } finally {
      setLoadingChapter(false);
    }
  };

  const handleRecalibrateByTension = async () => {
    if (!activeChapter) return;
    setSavingEdit(true);
    try {
      const res = await fetch(`/api/chapters/${activeChapter.chapterNumber}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "recalibrateByTension",
          tensionScore: editTension,
          title: editTitle,
          prevHookAnchor: editPrevHook,
          nextHookAnchor: editNextHook,
          locationTag: editLocation,
          keyProps: editProps,
        }),
      });
      const data = await res.json();
      if (data.chapter) {
        syncActiveChapterState(data.chapter);
        setChapters((prev) =>
          prev.map((c) =>
            c.chapterNumber === data.chapter.chapterNumber ? data.chapter : c
          )
        );
        showToast(
          `已按高潮张力 (${data.chapter.tensionScore}/100 · ${data.chapter.pacingTier}) 动态校准全文：共 ${data.chapter.actualWordCount} 字`
        );
      }
    } catch (e) {
      console.error(e);
      showToast("高潮字数重算失败");
    } finally {
      setSavingEdit(false);
    }
  };

  const handleSaveManualEdit = async (runDeAiPass: boolean) => {
    if (!activeChapter) return;
    setSavingEdit(true);
    try {
      const res = await fetch(`/api/chapters/${activeChapter.chapterNumber}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editTitle,
          tensionScore: editTension,
          prevHookAnchor: editPrevHook,
          nextHookAnchor: editNextHook,
          locationTag: editLocation,
          keyProps: editProps,
          polishedContent: editContent,
          runDeAiPass,
        }),
      });
      const data = await res.json();
      if (data.chapter) {
        syncActiveChapterState(data.chapter);
        setChapters((prev) =>
          prev.map((c) =>
            c.chapterNumber === data.chapter.chapterNumber ? data.chapter : c
          )
        );
        showToast(
          runDeAiPass
            ? `已完成去AI味深度润色并保存（当前实测 ${data.chapter.actualWordCount} 字）`
            : `手稿修改已保存入库（当前实测 ${data.chapter.actualWordCount} 字）`
        );
      }
    } catch (e) {
      console.error(e);
      showToast("保存章节失败");
    } finally {
      setSavingEdit(false);
    }
  };

  const handleBatchGenerateNext = async (count = 3) => {
    const startChap = Math.min(1500, selectedChapterNum + 1);
    setBatchLoading(true);
    try {
      const res = await fetch("/api/chapters/batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ startChapter: startChap, count }),
      });
      const data = await res.json();
      if (data.generated && data.generated.length > 0) {
        await fetchStudioOverview();
        syncActiveChapterState(data.generated[0]);
        showToast(
          data.message || `已连续续写第 ${startChap} 章起共 ${count} 章`
        );
      }
    } catch (e) {
      console.error(e);
      showToast("批量连续续写失败");
    } finally {
      setBatchLoading(false);
    }
  };

  const handleRunSandboxDeAi = async () => {
    if (!sandboxInput.trim()) return;
    setSandboxLoading(true);
    try {
      const res = await fetch("/api/de-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rawText: sandboxInput,
          chapterNumber: selectedChapterNum,
          tensionScore: activeChapter?.tensionScore ?? 72,
        }),
      });
      const data = await res.json();
      if (data.polishedText) {
        setSandboxOutput(data.polishedText);
        setSandboxNotes(data.notes || []);
        showToast("已完成实时去AI味改写与跨章钩子锚定");
      }
    } catch (e) {
      console.error(e);
      showToast("去AI味改写失败");
    } finally {
      setSandboxLoading(false);
    }
  };

  const handleAddRule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRulePattern.trim() || !newRuleStrategy.trim()) return;
    try {
      const res = await fetch("/api/de-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "addRule",
          category: newRuleCategory,
          badPattern: newRulePattern,
          replacementStrategy: newRuleStrategy,
        }),
      });
      const data = await res.json();
      if (data.rule) {
        setDeAiRules((prev) => [...prev, data.rule]);
        setNewRulePattern("");
        setNewRuleStrategy("");
        showToast("已新增自定义去AI味规则");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCopyChapter = () => {
    if (!activeChapter) return;
    const textToCopy = `# 第${String(activeChapter.chapterNumber).padStart(
      4,
      "0"
    )}章 ${activeChapter.title}\n\n${activeChapter.polishedContent}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    showToast(
      `已复制第${String(activeChapter.chapterNumber).padStart(4, "0")}章全文（${
        activeChapter.actualWordCount
      }字）`
    );
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportMarkdown = () => {
    const content = chapters
      .map(
        (c) =>
          `# 第${String(c.chapterNumber).padStart(4, "0")}章_${c.title}\n` +
          `> 所属卷宗：第${String(c.volumeNumber).padStart(2, "0")}卷 | 模式：${
            c.mode
          } | 剧情高潮张力：${c.tensionScore}/100（${
            c.pacingTier
          }） | 实测字数：${c.actualWordCount}字\n` +
          `> 承上锚点：${c.prevHookAnchor}\n` +
          `> 启下钩子：${c.nextHookAnchor}\n\n` +
          `${c.polishedContent}\n\n---\n`
      )
      .join("\n");

    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `鹏城属相局_去AI精修与1500章续写合集_${chapters.length}章.md`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`已导出当前入库的 ${chapters.length} 章完整精修与续写手稿`);
  };

  const filteredVolumes = useMemo(() => {
    if (activeVolumeFilter === "refine") {
      return volumes.filter((v) => v.volumeNumber <= 10);
    }
    if (activeVolumeFilter === "continue") {
      return volumes.filter((v) => v.volumeNumber >= 11);
    }
    return volumes;
  }, [volumes, activeVolumeFilter]);

  const parsedTransformNotes = useMemo(() => {
    if (!activeChapter?.deAiTransformNotes) return [];
    try {
      return JSON.parse(activeChapter.deAiTransformNotes) as string[];
    } catch {
      return [activeChapter.deAiTransformNotes];
    }
  }, [activeChapter]);

  const paragraphs = useMemo(() => {
    if (!activeChapter?.polishedContent) return [];
    return activeChapter.polishedContent
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);
  }, [activeChapter]);

  const storedChapterMap = useMemo(() => {
    const map = new Map<number, ChapterItem>();
    for (const c of chapters) {
      map.set(c.chapterNumber, c);
    }
    return map;
  }, [chapters]);

  const editLiveCharCount = useMemo(() => {
    return editContent.replace(/\s+/g, "").length;
  }, [editContent]);

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#E8E4DC] flex flex-col">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#151921] border border-[#D4A853] text-[#F4E8C1] px-4 py-3 rounded-md shadow-2xl">
          <CheckCircle2 className="w-4 h-4 text-[#D4A853] shrink-0" />
          <span className="text-sm font-medium">{toastMsg}</span>
        </div>
      )}

      {/* Top Sticky Studio Command Bar */}
      <header className="sticky top-0 z-30 bg-[#0D0F12]/95 backdrop-blur-md border-b border-[#262C3A] px-4 lg:px-8 py-3">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-md bg-gradient-to-br from-[#D4A853]/25 to-[#C84B31]/20 border border-[#D4A853]/60 flex items-center justify-center shadow-inner">
              <Compass className="w-5 h-5 text-[#D4A853]" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="font-serif-cn text-lg lg:text-xl font-bold tracking-wide text-[#F3EFE6]">
                  《鹏城属相局》千五百章·去AI精修与连载续写总控台
                </h1>
                <span className="text-xs font-mono-code uppercase px-2 py-0.5 rounded bg-[#C84B31]/20 text-[#F29B88] border border-[#C84B31]/40">
                  15卷 · 1500章全闭环
                </span>
                <span className="text-xs font-mono-code px-2 py-0.5 rounded bg-[#D4A853]/15 text-[#D4A853] border border-[#D4A853]/30">
                  舟记便民核算铺·总账房
                </span>
              </div>
              <p className="text-xs text-[#9AA0A6] mt-0.5">
                源仓定向优化：
                <span className="font-mono-code text-[#D4A853]/90 ml-1">
                  Mack-top/xiaohuo-4/.../Gemini_write/output/鹏城属相局
                </span>
                <span className="mx-2 text-[#262C3A]">|</span>
                根除机械套话与复读章节 · 前后章钩子咬合 · 续写第1001–1500章（每章~2500字随高潮动态波动）
              </p>
            </div>
          </div>

          {/* Right Quick Actions & Direct 1-1500 Chapter Jump */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const num = parseInt(jumpInput, 10);
                if (!isNaN(num)) loadOrSynthesizeChapter(num);
              }}
              className="flex items-center bg-[#151921] border border-[#262C3A] rounded-md overflow-hidden focus-within:border-[#D4A853]"
            >
              <span className="pl-3 pr-1.5 text-xs text-[#9AA0A6] flex items-center gap-1">
                <Search className="w-3.5 h-3.5 text-[#D4A853]" />
                直达章节 (1-1500):
              </span>
              <input
                type="number"
                min={1}
                max={1500}
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                className="w-20 bg-transparent px-2 py-1.5 text-sm font-mono-code text-[#F3EFE6] focus:outline-none"
              />
              <button
                type="submit"
                disabled={loadingChapter}
                className="px-3 py-1.5 bg-[#D4A853]/20 hover:bg-[#D4A853]/35 text-[#D4A853] text-xs font-semibold border-l border-[#262C3A] transition cursor-pointer"
              >
                {loadingChapter ? "调取中…" : "调档/生成"}
              </button>
            </form>

            <button
              onClick={() => handleBatchGenerateNext(3)}
              disabled={batchLoading}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#C84B31] hover:bg-[#B23E26] text-white text-xs font-semibold transition shadow-sm cursor-pointer disabled:opacity-50"
            >
              <Zap className="w-3.5 h-3.5" />
              {batchLoading
                ? "连续续写中…"
                : `从第${Math.min(1500, selectedChapterNum + 1)}章连续续写3章`}
            </button>

            <button
              onClick={handleExportMarkdown}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#D4A853] hover:bg-[#E2B96B] text-[#0D0F12] text-xs font-semibold transition shadow-sm cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              导出精修/续写合集 (.md)
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-[1600px] w-full mx-auto px-4 lg:px-8 py-5 flex-1 flex flex-col gap-5">
        {/* Top 4 KPI Metrics + Climax Wave Visualizer Bar */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* 4 Metric Cards */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="bg-[#151921] border border-[#262C3A] rounded-md p-3.5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-[#9AA0A6]">
                <span>连载总规模 (前精修+后续写)</span>
                <Layers className="w-4 h-4 text-[#D4A853]" />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold font-mono-code text-[#F3EFE6]">
                  1,500
                </span>
                <span className="text-xs text-[#D4A853]">
                  章 / 全15卷（已入库 {chapters.length} 章全文）
                </span>
              </div>
              <div className="mt-2 text-[11px] text-[#9AA0A6] flex items-center justify-between">
                <span>第01-10卷：去AI精修</span>
                <span className="text-[#3E8E6C]">第11-15卷：500章新续写</span>
              </div>
            </div>

            <div className="bg-[#151921] border border-[#262C3A] rounded-md p-3.5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-[#9AA0A6]">
                <span>单章字数与高潮动态波动</span>
                <TrendingUp className="w-4 h-4 text-[#D9822B]" />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold font-mono-code text-[#F3EFE6]">
                  {activeChapter?.actualWordCount ?? stats.avgWordCount}
                </span>
                <span className="text-xs text-[#D9822B]">
                  字（全书均值 {stats.avgWordCount} 字）
                </span>
              </div>
              <div className="mt-2 text-[11px] text-[#9AA0A6] flex items-center justify-between">
                <span>平缓铺垫: ~2200字</span>
                <span className="text-[#D4A853]">高潮掀桌: ~2950字</span>
              </div>
            </div>

            <div className="bg-[#151921] border border-[#262C3A] rounded-md p-3.5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-[#9AA0A6]">
                <span>去AI味道·套话清除率</span>
                <Sparkles className="w-4 h-4 text-[#3E8E6C]" />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold font-mono-code text-[#3E8E6C]">
                  {activeChapter?.aiFlavorBefore ?? 82}% →{" "}
                  {activeChapter?.aiFlavorAfter ?? 3}%
                </span>
              </div>
              <div className="mt-2 text-[11px] text-[#9AA0A6] truncate">
                已清理“心率一百三/三下停两下/空气凝固”
              </div>
            </div>

            <div className="bg-[#151921] border border-[#262C3A] rounded-md p-3.5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-[#9AA0A6]">
                <span>前后章节钩子咬合状态</span>
                <Link2 className="w-4 h-4 text-[#D4A853]" />
              </div>
              <div className="mt-2 flex items-center gap-2">
                <span className="text-lg font-bold text-[#F3EFE6]">
                  100% 承上启下锁死
                </span>
              </div>
              <div className="mt-2 text-[11px] text-[#3E8E6C] flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                第1000章碎铜牌 ➔ 第1001章咸水提单无缝接续
              </div>
            </div>
          </div>

          {/* Interactive Climax Fluctuation & Word Count Wave Chart */}
          <div className="lg:col-span-7 bg-[#151921] border border-[#262C3A] rounded-md p-3.5 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#D4A853]">
                  剧情高潮波动与单章字数联动曲线 (2500字基准 · 点击节点秒切章节)
                </span>
              </div>
              <div className="flex items-center gap-3 text-[11px] text-[#9AA0A6]">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#D4A853] inline-block" />
                  前千章精修节点
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#C84B31] inline-block" />
                  1001-1500续写高潮链
                </span>
              </div>
            </div>

            {/* Interactive Bar/Wave Nodes */}
            <div className="grid grid-cols-13 gap-1.5 items-end h-24 pt-3 px-1 border-b border-[#262C3A]/80 relative">
              {/* 2500 Word Baseline Indicator */}
              <div
                className="absolute left-0 right-0 border-t border-dashed border-[#D4A853]/40 pointer-events-none flex justify-end pr-1"
                style={{ bottom: "52%" }}
              >
                <span className="text-[10px] font-mono-code text-[#D4A853]/80 -mt-3.5 bg-[#151921] px-1">
                  2500字基准线
                </span>
              </div>

              {chapters.slice(0, 13).map((chap) => {
                const isSelected = chap.chapterNumber === selectedChapterNum;
                const heightPct = Math.max(
                  28,
                  Math.min(
                    98,
                    Math.round(((chap.actualWordCount - 1900) / 1250) * 100)
                  )
                );
                const isContinuation = chap.chapterNumber > 1000;
                return (
                  <button
                    key={chap.chapterNumber}
                    onClick={() => loadOrSynthesizeChapter(chap.chapterNumber)}
                    title={`第${chap.chapterNumber}章《${chap.title}》 | 张力:${chap.tensionScore} (${chap.pacingTier}) | 字数:${chap.actualWordCount}字`}
                    className={`group relative flex flex-col items-center justify-end h-full cursor-pointer transition`}
                  >
                    <span
                      className={`text-[10px] font-mono-code mb-1 transition ${
                        isSelected
                          ? "text-[#F3EFE6] font-bold"
                          : "text-[#9AA0A6] group-hover:text-[#D4A853]"
                      }`}
                    >
                      {chap.actualWordCount}
                    </span>
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-t-xs transition-all ${
                        isSelected
                          ? "bg-[#F4E8C1] ring-2 ring-[#D4A853]"
                          : isContinuation
                          ? "bg-[#C84B31]/80 group-hover:bg-[#C84B31]"
                          : "bg-[#D4A853]/75 group-hover:bg-[#D4A853]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Chapter labels under bars */}
            <div className="grid grid-cols-13 gap-1.5 pt-1.5 px-1">
              {chapters.slice(0, 13).map((chap) => {
                const isSelected = chap.chapterNumber === selectedChapterNum;
                return (
                  <button
                    key={chap.chapterNumber}
                    onClick={() => loadOrSynthesizeChapter(chap.chapterNumber)}
                    className={`text-center font-mono-code text-[10px] truncate cursor-pointer ${
                      isSelected
                        ? "text-[#D4A853] font-bold underline"
                        : "text-[#9AA0A6] hover:text-[#E8E4DC]"
                    }`}
                  >
                    #{chap.chapterNumber}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Quick Milestone Chain Bar */}
        <section className="bg-[#151921] border border-[#262C3A] rounded-md px-4 py-2.5 flex items-center justify-between gap-3 overflow-x-auto">
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-semibold text-[#D4A853] flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              核心衔接链与续写示范速览：
            </span>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {[
              { num: 1, label: "0001·删帖人(精修)" },
              { num: 96, label: "0096·根除心率130模板" },
              { num: 999, label: "0999·刻痕止于桌沿" },
              { num: 1000, label: "1000·按碎十三席(千章终)" },
              { num: 1001, label: "1001·咸水回执(续写首章)" },
              { num: 1002, label: "1002·零号渡轮" },
              { num: 1003, label: "1003·第十二沉桩" },
              { num: 1004, label: "1004·海雾折旧(小高潮)" },
              { num: 1101, label: "1101·岁星旧契" },
              { num: 1201, label: "1201·六十甲子开盘" },
              { num: 1350, label: "1350·万家算盘(3000字大高潮)" },
              { num: 1499, label: "1499·最后一页红格账" },
              { num: 1500, label: "1500·人间不标价(大结局)" },
            ].map((item) => {
              const active = selectedChapterNum === item.num;
              const isNew = item.num >= 1001;
              return (
                <button
                  key={item.num}
                  onClick={() => loadOrSynthesizeChapter(item.num)}
                  className={`px-2.5 py-1 rounded text-xs font-mono-code transition cursor-pointer ${
                    active
                      ? "bg-[#D4A853] text-[#0D0F12] font-bold shadow"
                      : isNew
                      ? "bg-[#C84B31]/15 text-[#F29B88] border border-[#C84B31]/35 hover:bg-[#C84B31]/30"
                      : "bg-[#0D0F12] text-[#E8E4DC] border border-[#262C3A] hover:border-[#D4A853]/60"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Main 3-Column Studio Workbench */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT RAIL: 15-Volume & 1500-Chapter Navigator (3 cols) */}
          <aside className="lg:col-span-3 bg-[#151921] border border-[#262C3A] rounded-md flex flex-col max-h-[860px]">
            <div className="p-3.5 border-b border-[#262C3A]">
              <div className="flex items-center justify-between mb-2.5">
                <h2 className="text-sm font-bold text-[#F3EFE6] flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#D4A853]" />
                  全15卷·1500章卷宗树
                </h2>
                <span className="text-[11px] font-mono-code text-[#9AA0A6]">
                  0001 - 1500
                </span>
              </div>

              {/* Filter Tabs */}
              <div className="grid grid-cols-3 gap-1 bg-[#0D0F12] p-1 rounded border border-[#262C3A] text-xs">
                <button
                  onClick={() => setActiveVolumeFilter("all")}
                  className={`py-1 rounded font-medium transition cursor-pointer ${
                    activeVolumeFilter === "all"
                      ? "bg-[#D4A853] text-[#0D0F12] font-semibold"
                      : "text-[#9AA0A6] hover:text-[#E8E4DC]"
                  }`}
                >
                  全部(15卷)
                </button>
                <button
                  onClick={() => setActiveVolumeFilter("refine")}
                  className={`py-1 rounded font-medium transition cursor-pointer ${
                    activeVolumeFilter === "refine"
                      ? "bg-[#D4A853] text-[#0D0F12] font-semibold"
                      : "text-[#9AA0A6] hover:text-[#E8E4DC]"
                  }`}
                >
                  前千章精修
                </button>
                <button
                  onClick={() => setActiveVolumeFilter("continue")}
                  className={`py-1 rounded font-medium transition cursor-pointer ${
                    activeVolumeFilter === "continue"
                      ? "bg-[#C84B31] text-white font-semibold"
                      : "text-[#9AA0A6] hover:text-[#E8E4DC]"
                  }`}
                >
                  后五百续写
                </button>
              </div>
            </div>

            {/* Volume Accordion List */}
            <div className="overflow-y-auto flex-1 divide-y divide-[#262C3A]/70">
              {filteredVolumes.map((vol) => {
                const isExpanded = expandedVolume === vol.volumeNumber;
                const isContinuation = vol.volumeNumber >= 11;
                const volStoredChaps = chapters.filter(
                  (c) => c.volumeNumber === vol.volumeNumber
                );

                // Quick chapter slots for this volume (start, climax, end, plus stored)
                const sampleNums = Array.from(
                  new Set([
                    vol.chapterRangeStart,
                    vol.chapterRangeStart + 1,
                    vol.chapterRangeStart + 2,
                    vol.chapterRangeStart + 3,
                    vol.climaxChapter,
                    vol.chapterRangeEnd - 1,
                    vol.chapterRangeEnd,
                    ...volStoredChaps.map((c) => c.chapterNumber),
                  ])
                ).sort((a, b) => a - b);

                return (
                  <div key={vol.volumeNumber} className="bg-[#151921]">
                    <button
                      onClick={() =>
                        setExpandedVolume(isExpanded ? 0 : vol.volumeNumber)
                      }
                      className={`w-full text-left p-3 transition flex items-start justify-between gap-2 cursor-pointer ${
                        isExpanded
                          ? "bg-[#1C222D]"
                          : "hover:bg-[#191E28]"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`text-[10px] font-mono-code px-1.5 py-0.5 rounded ${
                              isContinuation
                                ? "bg-[#C84B31]/25 text-[#F29B88] border border-[#C84B31]/40"
                                : "bg-[#D4A853]/15 text-[#D4A853] border border-[#D4A853]/30"
                            }`}
                          >
                            {isContinuation ? "连载续写" : "去AI精修"}
                          </span>
                          <span className="text-xs font-mono-code text-[#9AA0A6]">
                            第{String(vol.chapterRangeStart).padStart(4, "0")}-
                            {String(vol.chapterRangeEnd).padStart(4, "0")}章
                          </span>
                        </div>
                        <div className="font-serif-cn text-sm font-bold text-[#F3EFE6] mt-1 truncate">
                          {vol.title}
                        </div>
                      </div>
                      <span className="text-xs font-mono-code text-[#D4A853] shrink-0 mt-1">
                        {isExpanded ? "收起" : "展开"}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="px-3 pb-3 pt-1 bg-[#101319] border-t border-[#262C3A]/60 space-y-2.5">
                        <p className="text-xs text-[#B8B3A8] leading-relaxed">
                          <strong className="text-[#D4A853]">本卷主线：</strong>
                          {vol.coreConflict}
                        </p>
                        <div className="text-[11px] bg-[#151921] p-2 rounded border border-[#262C3A] text-[#9AA0A6]">
                          <strong className="text-[#3E8E6C]">
                            跨卷衔接桥：
                          </strong>
                          {vol.continuityBridge}
                        </div>

                        <div>
                          <div className="text-[11px] text-[#9AA0A6] mb-1.5 flex items-center justify-between">
                            <span>本卷重点章节与即时调档：</span>
                            <span className="font-mono-code text-[10px] text-[#D4A853]">
                              点击即刻读取/合成2500字全文
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-1.5">
                            {sampleNums.map((num) => {
                              const stored = storedChapterMap.get(num);
                              const isCurrent = selectedChapterNum === num;
                              return (
                                <button
                                  key={num}
                                  onClick={() => loadOrSynthesizeChapter(num)}
                                  className={`text-left px-2 py-1.5 rounded text-xs transition truncate cursor-pointer border ${
                                    isCurrent
                                      ? "bg-[#D4A853] text-[#0D0F12] border-[#D4A853] font-bold"
                                      : stored
                                      ? "bg-[#151921] text-[#E8E4DC] border-[#3E8E6C]/50 hover:border-[#D4A853]"
                                      : "bg-[#0D0F12] text-[#9AA0A6] border-[#262C3A] hover:text-[#E8E4DC]"
                                  }`}
                                >
                                  <span className="font-mono-code">
                                    #{String(num).padStart(4, "0")}
                                  </span>{" "}
                                  {stored
                                    ? stored.title
                                    : num === vol.climaxChapter
                                    ? "本卷高潮节点"
                                    : "点击生成全文"}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>

          {/* CENTER STAGE: Full 2500-Word Manuscript Reader, Continuity Bridge & Editor (6 cols) */}
          <section className="lg:col-span-6 bg-[#151921] border border-[#262C3A] rounded-md flex flex-col">
            {/* Manuscript Header Bar */}
            <div className="p-4 border-b border-[#262C3A] flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono-code text-xs px-2 py-0.5 rounded bg-[#D4A853]/20 text-[#D4A853] border border-[#D4A853]/40">
                    第{String(activeChapter?.volumeNumber ?? 11).padStart(2, "0")}卷
                  </span>
                  <span
                    className={`font-mono-code text-xs px-2 py-0.5 rounded ${
                      (activeChapter?.chapterNumber ?? 1001) > 1000
                        ? "bg-[#C84B31]/20 text-[#F29B88] border border-[#C84B31]/40"
                        : "bg-[#3E8E6C]/20 text-[#6CD4A8] border border-[#3E8E6C]/40"
                    }`}
                  >
                    {activeChapter?.mode ?? "连载续写"}
                  </span>
                  <span className="font-mono-code text-xs px-2 py-0.5 rounded bg-[#0D0F12] text-[#D9822B] border border-[#262C3A]">
                    高潮张力: {activeChapter?.tensionScore ?? 65}/100（
                    {activeChapter?.pacingTier ?? "暗流推演"}）
                  </span>
                  <span className="font-mono-code text-xs px-2 py-0.5 rounded bg-[#0D0F12] text-[#E8E4DC] border border-[#262C3A]">
                    正文: {activeChapter?.actualWordCount ?? 2500} 字 (目标{" "}
                    {activeChapter?.targetWordCount ?? 2500} 字)
                  </span>
                </div>

                <h2 className="font-serif-cn text-xl lg:text-2xl font-bold text-[#F3EFE6] mt-2">
                  第{String(activeChapter?.chapterNumber ?? 1001).padStart(4, "0")}章{" "}
                  {activeChapter?.title ?? "加载中…"}
                </h2>
                <p className="text-xs text-[#9AA0A6] mt-1 font-mono-code">
                  原档对照：{activeChapter?.legacyAiTitle} | 场景坐标：
                  <span className="text-[#D4A853]">
                    {activeChapter?.locationTag}
                  </span>
                </p>
              </div>

              {/* View Mode Switcher */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <div className="flex bg-[#0D0F12] p-1 rounded border border-[#262C3A] text-xs">
                  <button
                    onClick={() => setReaderTab("read")}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded transition cursor-pointer ${
                      readerTab === "read"
                        ? "bg-[#D4A853] text-[#0D0F12] font-semibold"
                        : "text-[#9AA0A6] hover:text-[#E8E4DC]"
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    精修定稿
                  </button>
                  <button
                    onClick={() => setReaderTab("diff")}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded transition cursor-pointer ${
                      readerTab === "diff"
                        ? "bg-[#D4A853] text-[#0D0F12] font-semibold"
                        : "text-[#9AA0A6] hover:text-[#E8E4DC]"
                    }`}
                  >
                    <GitCompare className="w-3.5 h-3.5" />
                    去AI对比审校
                  </button>
                  <button
                    onClick={() => setReaderTab("edit")}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded transition cursor-pointer ${
                      readerTab === "edit"
                        ? "bg-[#D4A853] text-[#0D0F12] font-semibold"
                        : "text-[#9AA0A6] hover:text-[#E8E4DC]"
                    }`}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    手稿调优/高潮扩写
                  </button>
                </div>

                <button
                  onClick={() =>
                    setPaperTheme((p) => (p === "dark" ? "parchment" : "dark"))
                  }
                  className="px-2.5 py-1.5 rounded text-xs bg-[#0D0F12] border border-[#262C3A] text-[#D4A853] hover:border-[#D4A853] transition cursor-pointer"
                >
                  {paperTheme === "dark" ? "宣纸模式" : "夜墨模式"}
                </button>

                <button
                  onClick={handleCopyChapter}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded text-xs bg-[#0D0F12] border border-[#262C3A] text-[#E8E4DC] hover:border-[#D4A853] transition cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[#3E8E6C]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#D4A853]" />
                  )}
                  {copied ? "已复制" : "复制本章"}
                </button>
              </div>
            </div>

            {/* Prev Chapter Continuity Bridge Card */}
            <div className="mx-4 mt-4 p-3 rounded-md bg-[#0D0F12] border-l-4 border-l-[#3E8E6C] border border-[#262C3A] flex items-start justify-between gap-3">
              <div className="text-xs leading-relaxed">
                <div className="font-semibold text-[#3E8E6C] flex items-center gap-1.5 mb-0.5">
                  <Link2 className="w-3.5 h-3.5" />
                  【承上锚点 · 与第
                  {String(
                    Math.max(1, (activeChapter?.chapterNumber ?? 1001) - 1)
                  ).padStart(4, "0")}
                  章无缝咬合】
                </div>
                <p className="text-[#C8C3B8]">
                  {activeChapter?.prevHookAnchor}
                </p>
              </div>
              {selectedChapterNum > 1 && (
                <button
                  onClick={() =>
                    loadOrSynthesizeChapter(selectedChapterNum - 1)
                  }
                  className="shrink-0 flex items-center gap-1 px-2.5 py-1.5 rounded bg-[#151921] hover:bg-[#1E2430] text-xs font-mono-code text-[#D4A853] border border-[#262C3A] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  上一章 (#{selectedChapterNum - 1})
                </button>
              )}
            </div>

            {/* TAB 1: FULL MANUSCRIPT READING VIEW */}
            {readerTab === "read" && (
              <div
                className={`m-4 p-6 lg:p-8 rounded-md border transition-colors ${
                  paperTheme === "parchment"
                    ? "bg-[#F5EFE4] text-[#1F1C18] border-[#D8CBB8]"
                    : "bg-[#11141B] text-[#E8E4DC] border-[#262C3A]"
                }`}
              >
                {loadingChapter ? (
                  <div className="py-24 text-center space-y-3">
                    <RefreshCw className="w-7 h-7 text-[#D4A853] animate-spin mx-auto" />
                    <p className="text-sm text-[#9AA0A6]">
                      正在按高潮波动曲线与前后章锚点调取/合成 2500 字精修手稿……
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Props & Sensory Metadata Bar */}
                    <div
                      className={`mb-6 pb-3 border-b flex flex-wrap items-center justify-between gap-2 text-xs ${
                        paperTheme === "parchment"
                          ? "border-[#D8CBB8] text-[#5C5346]"
                          : "border-[#262C3A] text-[#9AA0A6]"
                      }`}
                    >
                      <span>
                        <strong>核心信物/道具：</strong>
                        {activeChapter?.keyProps}
                      </span>
                      <span className="font-mono-code">
                        AI套话残留率：{activeChapter?.aiFlavorAfter ?? 3}%（已通过鹏城烟火质感校验）
                      </span>
                    </div>

                    {/* Novel Body Paragraphs */}
                    <article className="font-serif-cn text-[17px] leading-[1.95] space-y-5 max-w-[68ch] mx-auto">
                      {paragraphs.map((para, idx) => (
                        <p
                          key={idx}
                          className="indent-8 text-justify tracking-[0.015em] relative group"
                        >
                          <span
                            className={` -left-7 top-1 text-[10px] font-mono-code select-none opacity-40 group-hover:opacity-90 ${
                              paperTheme === "parchment"
                                ? "text-[#7A6E5D]"
                                : "text-[#68707E]"
                            }`}
                          >
                            ¶{String(idx + 1).padStart(2, "0")}
                          </span>
                          {para}
                        </p>
                      ))}
                    </article>
                  </>
                )}
              </div>
            )}

            {/* TAB 2: BEFORE VS AFTER DE-AI DIFF VIEW */}
            {readerTab === "diff" && (
              <div className="m-4 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Left: Raw AI-flavored template excerpt */}
                  <div className="bg-[#181215] border border-[#C93B3B]/40 rounded-md p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-[#F28B82] flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4" />
                        原仓库AI味重灾区草稿 (AI味浓度{" "}
                        {activeChapter?.aiFlavorBefore ?? 82}%)
                      </span>
                      <span className="text-[11px] font-mono-code px-2 py-0.5 rounded bg-[#C93B3B]/20 text-[#F28B82]">
                        已废弃模板
                      </span>
                    </div>
                    <p className="font-serif-cn text-sm leading-relaxed text-[#D8B8B8] whitespace-pre-line">
                      {activeChapter?.rawAiDraft}
                    </p>
                  </div>

                  {/* Right: De-AI Audit Checklist */}
                  <div className="bg-[#101917] border border-[#3E8E6C]/40 rounded-md p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-[#6CD4A8] flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        本章去AI味与跨章衔接精修日志 (AI味降至{" "}
                        {activeChapter?.aiFlavorAfter ?? 3}%)
                      </span>
                      <span className="text-[11px] font-mono-code px-2 py-0.5 rounded bg-[#3E8E6C]/20 text-[#6CD4A8]">
                        已生效
                      </span>
                    </div>
                    <ul className="space-y-2 text-xs text-[#C9E2D7] leading-relaxed">
                      {parsedTransformNotes.map((note, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="font-mono-code text-[#3E8E6C] font-bold">
                            0{idx + 1}.
                          </span>
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Refined Opening & Closing Hook Inspection */}
                <div className="bg-[#0D0F12] border border-[#262C3A] rounded-md p-4 space-y-3">
                  <div className="text-xs font-semibold text-[#D4A853]">
                    精修定稿首尾段落实测（彻底剔除“空气凝固/心率一百三/风暴来临”套话）：
                  </div>
                  <div className="p-3 rounded bg-[#151921] border border-[#262C3A]">
                    <span className="text-[11px] font-mono-code text-[#3E8E6C] block mb-1">
                      【章首第一段 · 实景切入与承上】
                    </span>
                    <p className="font-serif-cn text-sm text-[#E8E4DC] leading-relaxed">
                      {paragraphs[0]}
                    </p>
                  </div>
                  <div className="p-3 rounded bg-[#151921] border border-[#262C3A]">
                    <span className="text-[11px] font-mono-code text-[#D4A853] block mb-1">
                      【章末最后一段 · 实物留白与启下钩子】
                    </span>
                    <p className="font-serif-cn text-sm text-[#E8E4DC] leading-relaxed">
                      {paragraphs[paragraphs.length - 1]}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: INTERACTIVE MANUSCRIPT EDITOR & CLIMAX TENSION RECALIBRATOR */}
            {readerTab === "edit" && (
              <div className="m-4 p-4 bg-[#0D0F12] border border-[#262C3A] rounded-md space-y-4">
                {/* Climax Tension Slider */}
                <div className="p-3.5 rounded bg-[#151921] border border-[#D4A853]/40 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-xs font-bold text-[#D4A853] flex items-center gap-1.5">
                      <Sliders className="w-4 h-4" />
                      剧情高潮波动调节器（根据高潮起伏自动伸缩单章目标字数：2180–3080字）
                    </label>
                    <span className="font-mono-code text-xs px-2 py-0.5 rounded bg-[#D4A853]/20 text-[#F4E8C1]">
                      当前设定张力：{editTension}/100 ➔ 对应目标字数：约{" "}
                      {Math.round(2080 + (editTension / 100) * 880)} 字
                    </span>
                  </div>
                  <input
                    type="range"
                    min={25}
                    max={99}
                    value={editTension}
                    onChange={(e) => setEditTension(Number(e.target.value))}
                    className="w-full accent-[#D4A853] cursor-pointer"
                  />
                  <div className="flex items-center justify-between text-[11px] text-[#9AA0A6]">
                    <span>25-50: 平缓铺垫 (~2250字)</span>
                    <span>51-68: 暗流推演 (~2480字)</span>
                    <span>69-83: 交锋拆穿 (~2680字)</span>
                    <span>84-99: 高潮掀桌 (~2950字)</span>
                  </div>
                  <div className="pt-1 flex justify-end">
                    <button
                      onClick={handleRecalibrateByTension}
                      disabled={savingEdit}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#D4A853] hover:bg-[#E2B96B] text-[#0D0F12] text-xs font-bold transition cursor-pointer"
                    >
                      <RefreshCw
                        className={`w-3.5 h-3.5 ${
                          savingEdit ? "animate-spin" : ""
                        }`}
                      />
                      按当前高潮张力重算字数并重新合成全文
                    </button>
                  </div>
                </div>

                {/* Metadata Inputs */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs text-[#9AA0A6] mb-1">
                      章节标题（去AI模板化）
                    </label>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full bg-[#151921] border border-[#262C3A] rounded px-3 py-1.5 text-sm text-[#F3EFE6] focus:border-[#D4A853] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#9AA0A6] mb-1">
                      鹏城场景坐标
                    </label>
                    <input
                      type="text"
                      value={editLocation}
                      onChange={(e) => setEditLocation(e.target.value)}
                      className="w-full bg-[#151921] border border-[#262C3A] rounded px-3 py-1.5 text-sm text-[#F3EFE6] focus:border-[#D4A853] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#9AA0A6] mb-1">
                      跨章核心道具
                    </label>
                    <input
                      type="text"
                      value={editProps}
                      onChange={(e) => setEditProps(e.target.value)}
                      className="w-full bg-[#151921] border border-[#262C3A] rounded px-3 py-1.5 text-sm text-[#F3EFE6] focus:border-[#D4A853] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Continuity Hook Editors */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-[#3E8E6C] mb-1">
                      承上锚点（衔接第 {selectedChapterNum - 1} 章末尾）
                    </label>
                    <textarea
                      rows={2}
                      value={editPrevHook}
                      onChange={(e) => setEditPrevHook(e.target.value)}
                      className="w-full bg-[#151921] border border-[#262C3A] rounded p-2 text-xs text-[#E8E4DC] focus:border-[#D4A853] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#D4A853] mb-1">
                      启下钩子（锚定第 {selectedChapterNum + 1} 章开头）
                    </label>
                    <textarea
                      rows={2}
                      value={editNextHook}
                      onChange={(e) => setEditNextHook(e.target.value)}
                      className="w-full bg-[#151921] border border-[#262C3A] rounded p-2 text-xs text-[#E8E4DC] focus:border-[#D4A853] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Full Chapter Textarea */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs text-[#9AA0A6]">
                      章节正文手稿编辑（支持一键去AI味过滤与保存入库）
                    </label>
                    <span className="font-mono-code text-xs text-[#D4A853]">
                      实时字数统计：{editLiveCharCount} 字
                    </span>
                  </div>
                  <textarea
                    rows={16}
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="w-full bg-[#151921] border border-[#262C3A] rounded p-4 font-serif-cn text-base leading-relaxed text-[#F3EFE6] focus:border-[#D4A853] focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-3">
                  <button
                    onClick={() => handleSaveManualEdit(true)}
                    disabled={savingEdit}
                    className="flex items-center gap-1.5 px-4 py-2 rounded bg-[#C84B31] hover:bg-[#B23E26] text-white text-xs font-semibold transition cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    执行去AI味过滤并保存
                  </button>
                  <button
                    onClick={() => handleSaveManualEdit(false)}
                    disabled={savingEdit}
                    className="flex items-center gap-1.5 px-4 py-2 rounded bg-[#D4A853] hover:bg-[#E2B96B] text-[#0D0F12] text-xs font-bold transition cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    直接保存手稿入库
                  </button>
                </div>
              </div>
            )}

            {/* Next Chapter Continuity Hook Card */}
            <div className="mx-4 mb-4 p-3 rounded-md bg-[#0D0F12] border-l-4 border-l-[#D4A853] border border-[#262C3A] flex items-start justify-between gap-3">
              <div className="text-xs leading-relaxed">
                <div className="font-semibold text-[#D4A853] flex items-center gap-1.5 mb-0.5">
                  <Link2 className="w-3.5 h-3.5" />
                  【启下钩子 · 直接喂给第
                  {String(
                    Math.min(1500, (activeChapter?.chapterNumber ?? 1001) + 1)
                  ).padStart(4, "0")}
                  章首段】
                </div>
                <p className="text-[#C8C3B8]">
                  {activeChapter?.nextHookAnchor}
                </p>
              </div>
              {selectedChapterNum < 1500 && (
                <button
                  onClick={() =>
                    loadOrSynthesizeChapter(selectedChapterNum + 1)
                  }
                  className="shrink-0 flex items-center gap-1 px-3 py-1.5 rounded bg-[#D4A853] hover:bg-[#E2B96B] text-xs font-mono-code font-bold text-[#0D0F12] transition cursor-pointer"
                >
                  下一章 (#{selectedChapterNum + 1})
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </section>

          {/* RIGHT RAIL: De-AI Diagnostic Sandbox, Rule Engine & 1500-Chapter Matrix (3 cols) */}
          <aside className="lg:col-span-3 bg-[#151921] border border-[#262C3A] rounded-md flex flex-col">
            <div className="p-3.5 border-b border-[#262C3A]">
              <div className="grid grid-cols-3 gap-1 bg-[#0D0F12] p-1 rounded border border-[#262C3A] text-xs">
                <button
                  onClick={() => setRightTab("sandbox")}
                  className={`py-1.5 rounded font-medium transition cursor-pointer ${
                    rightTab === "sandbox"
                      ? "bg-[#D4A853] text-[#0D0F12] font-semibold"
                      : "text-[#9AA0A6] hover:text-[#E8E4DC]"
                  }`}
                >
                  去AI改写沙盒
                </button>
                <button
                  onClick={() => setRightTab("rules")}
                  className={`py-1.5 rounded font-medium transition cursor-pointer ${
                    rightTab === "rules"
                      ? "bg-[#D4A853] text-[#0D0F12] font-semibold"
                      : "text-[#9AA0A6] hover:text-[#E8E4DC]"
                  }`}
                >
                  去AI规则库({deAiRules.length})
                </button>
                <button
                  onClick={() => setRightTab("matrix")}
                  className={`py-1.5 rounded font-medium transition cursor-pointer ${
                    rightTab === "matrix"
                      ? "bg-[#D4A853] text-[#0D0F12] font-semibold"
                      : "text-[#9AA0A6] hover:text-[#E8E4DC]"
                  }`}
                >
                  百章矩阵速跳
                </button>
              </div>
            </div>

            {/* RIGHT TAB 1: REALTIME DE-AI REWRITER SANDBOX */}
            {rightTab === "sandbox" && (
              <div className="p-4 space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-[#F3EFE6] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#D4A853]" />
                    《鹏城属相局》实时去AI味改写器
                  </h3>
                  <p className="text-xs text-[#9AA0A6] mt-1 leading-relaxed">
                    粘贴原仓库任意带有AI套话的段落，自动清除“心率一百三/三下停两下/嘴角勾起弧度/空气凝固”，注入白藤街与老铜秤细节。
                  </p>
                </div>

                <div>
                  <label className="block text-xs text-[#9AA0A6] mb-1">
                    待去AI味原稿段落：
                  </label>
                  <textarea
                    rows={5}
                    value={sandboxInput}
                    onChange={(e) => setSandboxInput(e.target.value)}
                    className="w-full bg-[#0D0F12] border border-[#262C3A] rounded p-2.5 text-xs font-serif-cn leading-relaxed text-[#E8E4DC] focus:border-[#D4A853] focus:outline-none"
                  />
                </div>

                <button
                  onClick={handleRunSandboxDeAi}
                  disabled={sandboxLoading}
                  className="w-full py-2 rounded bg-[#D4A853] hover:bg-[#E2B96B] text-[#0D0F12] text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {sandboxLoading
                    ? "正在执行去AI精修…"
                    : "一键去AI味道 + 锚定前后章钩子"}
                </button>

                {sandboxOutput && (
                  <div className="space-y-3 pt-2 border-t border-[#262C3A]">
                    <div className="p-3 rounded bg-[#101917] border border-[#3E8E6C]/50">
                      <span className="text-[11px] font-mono-code text-[#6CD4A8] block mb-1">
                        【去AI精修后输出】
                      </span>
                      <p className="font-serif-cn text-xs leading-relaxed text-[#F3EFE6]">
                        {sandboxOutput}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[11px] font-semibold text-[#D4A853]">
                        命中改写规则明细：
                      </span>
                      {sandboxNotes.map((n, idx) => (
                        <div
                          key={idx}
                          className="text-[11px] text-[#9AA0A6] flex items-start gap-1.5"
                        >
                          <span className="text-[#3E8E6C]">•</span>
                          <span>{n}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* GitHub Repo Specific Diagnostic Summary */}
                <div className="p-3 rounded bg-[#0D0F12] border border-[#262C3A] space-y-2">
                  <div className="text-xs font-bold text-[#F29B88] flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-[#C84B31]" />
                    原仓库核心AI痕迹诊断报告
                  </div>
                  <p className="text-[11px] text-[#9AA0A6] leading-relaxed">
                    1. <strong>标题循环复读：</strong>原仓第0081-0099章与第0981-0999章完全重名（《门缝下的冷光》《钢印边缘》《心率一百三》等），现已全部按实际案情重构。
                  </p>
                  <p className="text-[11px] text-[#9AA0A6] leading-relaxed">
                    2. <strong>千章断层续接：</strong>第1000章《无相》原稿止步于按碎十三席铜牌，现已通过“蛇口咸水提单”无缝续写第1001–1500章（后五卷）。
                  </p>
                </div>
              </div>
            )}

            {/* RIGHT TAB 2: DE-AI RULES DATABASE */}
            {rightTab === "rules" && (
              <div className="p-4 space-y-4 max-h-[760px] overflow-y-auto">
                <form
                  onSubmit={handleAddRule}
                  className="p-3 rounded bg-[#0D0F12] border border-[#262C3A] space-y-2.5"
                >
                  <div className="text-xs font-bold text-[#D4A853] flex items-center gap-1">
                    <Plus className="w-3.5 h-3.5" />
                    新增自定义去AI替换规则
                  </div>
                  <select
                    value={newRuleCategory}
                    onChange={(e) => setNewRuleCategory(e.target.value)}
                    className="w-full bg-[#151921] border border-[#262C3A] rounded px-2 py-1 text-xs text-[#E8E4DC]"
                  >
                    <option value="高频AI套话清理">高频AI套话清理</option>
                    <option value="模板化标题重构">模板化标题重构</option>
                    <option value="鹏城烟火感官注入">鹏城烟火感官注入</option>
                    <option value="跨章钩子锚定">跨章钩子锚定</option>
                  </select>
                  <input
                    type="text"
                    placeholder="禁用AI套话（如：眼神闪过一丝寒芒）"
                    value={newRulePattern}
                    onChange={(e) => setNewRulePattern(e.target.value)}
                    className="w-full bg-[#151921] border border-[#262C3A] rounded px-2.5 py-1.5 text-xs text-[#E8E4DC]"
                  />
                  <input
                    type="text"
                    placeholder="替换写法（如：目光停在工牌毛刺上）"
                    value={newRuleStrategy}
                    onChange={(e) => setNewRuleStrategy(e.target.value)}
                    className="w-full bg-[#151921] border border-[#262C3A] rounded px-2.5 py-1.5 text-xs text-[#E8E4DC]"
                  />
                  <button
                    type="submit"
                    className="w-full py-1.5 rounded bg-[#D4A853] text-[#0D0F12] text-xs font-bold cursor-pointer"
                  >
                    添加至规则库
                  </button>
                </form>

                <div className="space-y-2.5">
                  {deAiRules.map((rule) => (
                    <div
                      key={rule.id}
                      className="p-3 rounded bg-[#0D0F12] border border-[#262C3A] space-y-1.5 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="px-1.5 py-0.5 rounded bg-[#D4A853]/15 text-[#D4A853] text-[10px] font-mono-code">
                          {rule.category}
                        </span>
                        <span className="font-mono-code text-[10px] text-[#3E8E6C]">
                          已拦截 {rule.hitCount} 次
                        </span>
                      </div>
                      <p className="text-[#F28B82] line-through opacity-85">
                        禁用：{rule.badPattern}
                      </p>
                      <p className="text-[#C9E2D7]">
                        精修策略：{rule.replacementStrategy}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* RIGHT TAB 3: 100-CHAPTER MATRIX FOR CURRENT VOLUME */}
            {rightTab === "matrix" && (
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#F3EFE6]">
                    第{String(expandedVolume || 11).padStart(2, "0")}卷 · 百章矩阵
                  </span>
                  <span className="text-[11px] font-mono-code text-[#D4A853]">
                    点击任意章号即刻生成2500字
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1.5 max-h-[620px] overflow-y-auto pr-1">
                  {Array.from({ length: 100 }, (_, i) => {
                    const chapNum =
                      ((expandedVolume || 11) - 1) * 100 + i + 1;
                    const isSaved = storedChapterMap.has(chapNum);
                    const isSelected = selectedChapterNum === chapNum;
                    return (
                      <button
                        key={chapNum}
                        onClick={() => loadOrSynthesizeChapter(chapNum)}
                        className={`py-1.5 rounded font-mono-code text-xs transition cursor-pointer border ${
                          isSelected
                            ? "bg-[#D4A853] text-[#0D0F12] border-[#D4A853] font-bold"
                            : isSaved
                            ? "bg-[#101917] text-[#6CD4A8] border-[#3E8E6C]/50 hover:border-[#D4A853]"
                            : "bg-[#0D0F12] text-[#9AA0A6] border-[#262C3A] hover:text-[#E8E4DC] hover:border-[#D4A853]/40"
                        }`}
                      >
                        {String(chapNum).padStart(4, "0")}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </aside>
        </section>
      </main>
    </div>
  );
}
