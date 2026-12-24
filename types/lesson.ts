/**
 * Content model for the portal's lesson-based courses (MS Office, OAP, EHR,
 * and the career programs).
 *
 * DESIGN NOTE
 * -----------
 * The original model was built around screenshots: a heading, a one-line
 * caption, and a picture. That teaches a click path but not a decision. The
 * blocks added below — `scenario`, `worked-example`, `key-terms`, `table` —
 * exist so a lesson can do what the ENG0300 Reading Lab does: frame a real
 * situation, model the reasoning out loud, and name the rule the learner
 * should carry to the next task.
 *
 * Every field added here is optional so the existing lesson files keep
 * compiling while they are upgraded course by course.
 */

export type ContentBlock =
  | {
      type: "paragraph";
      text: string;
    }

  | {
      type: "image";
      src: string;
      alt: string;
      caption?: string;
    }

  | {
      type: "list";
      items: string[];
      ordered?: boolean;
      start?: number;
    }

  | {
      /**
       * `version` flags Microsoft 365 and Office 2024 differences — the
       * screenshots in this portal were captured in 2019, and where the
       * current release moved a command the learner needs to be told.
       */
      type: "callout";
      variant: "info" | "warning" | "success" | "version";
      text: string;
    }

  | {
      type: "tip";
      text: string;
    }

  | {
      type: "code";
      code: string;
      language?: string;
    }

  | {
      type: "download";
      name: string;
      url: string;
    }

  | {
      /**
       * Opens a lesson by putting the learner in a specific job situation, so
       * the procedure that follows has a reason to exist. Modeled on the
       * "Real-World Scenario" openers in the OAP courses.
       */
      type: "scenario";
      title?: string;
      /** e.g. "You are the front-desk assistant at Lakeside Medical." */
      role?: string;
      text: string;
      /** What the learner should be able to produce by the end. */
      task?: string;
    }

  | {
      /**
       * A think-aloud walkthrough: the moves an experienced user makes and,
       * critically, *why* each one. This is the block that turns a click path
       * into instruction.
       */
      type: "worked-example";
      title: string;
      /** The concrete job being done. */
      task: string;
      steps: {
        move: string;
        /** The reasoning behind the move — never a restatement of it. */
        why: string;
      }[];
      /** What the learner ends up with. */
      result: string;
      /** The transferable rule. */
      takeaway?: string;
    }

  | {
      type: "key-terms";
      terms: {
        term: string;
        definition: string;
      }[];
    }

  | {
      type: "table";
      caption?: string;
      columns: string[];
      rows: string[][];
    }

  | {
      /**
       * A button-style link to another page, e.g. a part of the Typing Lab
       * ("/typing-lab/tests"). Internal paths use next/link; an external URL
       * opens in a new tab.
       */
      type: "link";
      href: string;
      label: string;
      description?: string;
    }

  | {
      /**
       * A hands-on step in the BEOC EHR Simulator (ehr.beocdigital.org):
       * where to go, which role to work as, and — when there is one — the
       * graded simulation the instructor assigns for it. Renders as a launch
       * card that deep-links into the simulator (lib/ehr-simulator.ts).
       */
      type: "simulator";
      title: string;
      /** The workspace to open, a path inside the simulator such as "/ehr/schedule". */
      path?: string;
      /** The role to switch to in the simulator's top bar, e.g. "Front Desk". */
      role?: string;
      /** Exact title of the graded simulation under Assignments, when this lab has one. */
      assignment?: string;
      steps: string[];
      /** What to have on screen, or hand in, when you are done. */
      done?: string;
    }

  | {
      /**
       * Drag-and-drop practice game (components/DragDrop.tsx). Works with a
       * mouse, touch, or tap-to-place, and checks itself.
       * - sort:  each item's `bucket` is the id of the group it belongs in.
       * - order: list `items` in the CORRECT order; the game shuffles them.
       * - match: each item's `match` is the text it pairs with (the item's
       *          `text` is the term; students drag the `match` cards).
       */
      type: "drag-drop";
      mode: "sort" | "order" | "match";
      title?: string;
      prompt: string;
      buckets?: { id: string; label: string }[];
      items: { id: string; text: string; bucket?: string; match?: string }[];
      /** Shown once everything is correct (or answers are revealed). */
      explanation?: string;
    }

  | {
      type: "knowledge-check";
      question: string;
      options: string[];
      correctIndex: number;
      /** Why the key is right. Shown after the learner answers. */
      explanation?: string;
      /**
       * Per-option reasoning, parallel to `options`. A wrong answer should
       * explain the specific misunderstanding it represents, not just say
       * "incorrect."
       */
      optionRationales?: string[];
    }

  | {
      /**
       * A timed, scored practice exam (components/PracticeExam.tsx). The
       * learner picks a form; a shorter form draws questions so every domain
       * keeps its share of the bank. Results break the score down by domain
       * and explain every question.
       */
      type: "practice-exam";
      /** Stable id; keys the in-progress attempt saved in the browser. */
      id: string;
      title: string;
      intro?: string;
      /** Shown under the score, e.g. how to read it. */
      resultNote?: string;
      domains: { id: string; label: string; reviewHref?: string }[];
      forms: { id: string; label: string; questions: number; minutes: number }[];
      questions: {
        id: string;
        domain: string;
        question: string;
        options: string[];
        correctIndex: number;
        explanation: string;
      }[];
    };

export interface LessonSection {
  heading: string;
  blocks: ContentBlock[];
}

export interface Lesson {
  slug: string;
  title: string;
  description: string;
  /** "By the end of this lesson you can…" — shown above the video. */
  objectives?: string[];
  videoUrl?: string;
  videoUrls?: string[];
  slides?: { src: string; alt: string }[];
  duration?: string;
  sections?: LessonSection[];
  challenge?: ContentBlock[];
  practiceFiles?: {
    name: string;
    url: string;
  }[];
}
