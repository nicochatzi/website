import { Prose } from "./Prose";

interface NoteProps {
  emoji?: string;
  children: React.ReactNode;
}

export const Note: React.FC<NoteProps> = ({ emoji, children }) => {
  return (
    <aside className="flex gap-4 rounded bg-panel p-4">
      {emoji ? <span>{emoji}</span> : null}
      <Prose>{children}</Prose>
    </aside>
  );
};
