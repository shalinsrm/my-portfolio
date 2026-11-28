import { cn } from "@/lib/utils";
import {
  Award,
  Flag,
  FolderArchive,
  Tag,
  User,
  Users,
} from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

interface Props {
  name: string;
  difficulty?: string;
  author?: string;
  category?: string;
  points?: string | number;
  solves?: string | number;
  file?: string;
  flag?: string;
  children?: ReactNode;
}

const difficultyColor: Record<string, string> = {
  easy: "text-emerald-400 border-emerald-500/40",
  medium: "text-amber-400 border-amber-500/40",
  hard: "text-red-400 border-red-500/40",
};

function Field({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof User;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <Icon className="size-4 shrink-0 text-muted-foreground" />
      <span className="text-xs uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
      <span className="font-medium">{children}</span>
    </div>
  );
}

export default function ChallengeInfo({
  name,
  difficulty,
  author,
  category,
  points,
  solves,
  file,
  flag,
  children,
}: Props) {
  return (
    <div className="my-6 rounded-xl border bg-card p-6 not-prose">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold">{name}</h3>
        {difficulty && (
          <span
            className={cn(
              "rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide",
              difficultyColor[difficulty.toLowerCase()] ??
                "text-muted-foreground border-border",
            )}
          >
            {difficulty}
          </span>
        )}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {author && (
          <Field icon={User} label="Author">
            {author}
          </Field>
        )}
        {category && (
          <Field icon={Tag} label="Category">
            {category}
          </Field>
        )}
        {points != null && (
          <Field icon={Award} label="Points">
            {points}
          </Field>
        )}
        {solves != null && (
          <Field icon={Users} label="Solves">
            {solves}
          </Field>
        )}
        {file && (
          <Field icon={FolderArchive} label="File">
            <Link
              href={file}
              className="underline underline-offset-4 hover:text-muted-foreground"
            >
              Download
            </Link>
          </Field>
        )}
      </div>

      {flag && (
        <div className="mt-4 border-t pt-4">
          <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-wide text-muted-foreground">
            <Flag className="size-4" />
            Flag
          </div>
          <code className="block overflow-x-auto rounded-md border bg-muted/40 px-3 py-2 font-mono text-sm">
            {flag}
          </code>
        </div>
      )}

      {children && (
        <div className="mt-4 border-t pt-4 text-sm text-muted-foreground">
          {children}
        </div>
      )}
    </div>
  );
}
