export type DocKind = "pdf" | "video" | "doc" | "image" | "link";

export type DocStatus = "Draft" | "Filed" | "Exhibit" | "Internal";

export type DocketItem = {
  id: string;
  title: string;
  /** Page that opens in the reader. PDF, or an HTML view of a Word/Excel file. */
  file?: string;
  /** Original Drive file, when the reader is showing a converted copy. */
  download?: string;
  href?: string;
  kind: DocKind;
  category: string;
  date: string;
  status: DocStatus;
  notes: string;
};

export type Docket = {
  matter: string;
  court: string;
  caseNumber: string;
  role: string;
  updated: string;
  intro: string;
  showAttachGuide: boolean;
  items: DocketItem[];
};
