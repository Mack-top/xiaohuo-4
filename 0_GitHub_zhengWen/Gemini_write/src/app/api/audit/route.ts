import { NextRequest, NextResponse } from "next/server";
import { auditChapterText } from "@/lib/novel-engine";

const ABSTRACT_EMOTION_PATTERNS: Array<{ pattern: RegExp; label: string; replacement: string }> = [
  {
    pattern: /他感到一阵(紧张|恐惧|害怕)/g,
    label: "抽象情绪直述（感到紧张/恐惧）",
    replacement: "他拇指抵住领口那半块玉牌的断口，呼吸停了一拍",
  },
  {
    pattern: /气氛(十分|非常|变得)?(凝重|紧张|压抑)/g,
    label: "抽象氛围概括（气氛凝重/紧张）",
    replacement: "屋里没人先开口，只有日光灯管镇流器低沉的嗡鸣声",
  },
  {
    pattern: /他心中(充满了|感到)?(愤怒|怒火)/g,
    label: "抽象情绪直述（心中愤怒）",
    replacement: "他把水笔帽按回去，咔哒一声，指节泛出冷白",
  },
  {
    pattern: /就在这时，?/g,
    label: "AI高频万能连接词（就在这时）",
    replacement: "",
  },
  {
    pattern: /与此同时，?/g,
    label: "AI高频转场词（与此同时）",
    replacement: "",
  },
  {
    pattern: /综上所述，?|总而言之，?/g,
    label: "议论文式总结词（综上所述/总而言之）",
    replacement: "账算到这一步，底牌已经翻开了。",
  },
  {
    pattern: /首先，?|其次，?|最后，?/g,
    label: "序列模板词（首先/其次/最后）",
    replacement: "",
  },
  {
    pattern: /然而，?/g,
    label: "书面转折词（然而）",
    replacement: "只是，",
  },
  {
    pattern: /不由得|不禁/g,
    label: "AI惯用心理垫词（不由得/不禁）",
    replacement: "",
  },
  {
    pattern: /第二天清晨，?|三天后，?|转眼间，?/g,
    label: "违规时间路标开头（硬规则19禁止）",
    replacement: "桌角那张带折痕的存根还没收起，",
  },
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text } = body as { text: string };

    if (!text?.trim()) {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }

    const initialAudit = auditChapterText(text);
    const detectedIssues: string[] = [];
    let polished = text;

    for (const item of ABSTRACT_EMOTION_PATTERNS) {
      if (item.pattern.test(polished)) {
        detectedIssues.push(item.label);
        polished = polished.replace(item.pattern, item.replacement);
      }
    }

    // Ensure at least one crisp short-sentence beat if all paragraphs are long
    const paras = polished.split(/\r?\n\r?\n/).filter((p) => p.trim());
    const hasShortBeat = paras.some((p) => p.trim().length <= 18);
    if (!hasShortBeat && paras.length >= 2) {
      paras.splice(1, 0, "没人接话。\n\n纸面上的数字是冷的。");
      polished = paras.join("\n\n");
      detectedIssues.push("段落长度过于均匀 → 已插入独句成段制造呼吸感");
    }

    const finalAudit = auditChapterText(polished);

    return NextResponse.json({
      initialAudit,
      finalAudit,
      detectedIssues,
      polishedText: polished,
    });
  } catch (error) {
    console.error("Audit failed:", error);
    return NextResponse.json({ error: "Audit failed" }, { status: 500 });
  }
}
