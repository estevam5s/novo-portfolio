import { NotesPageContent } from "@/components/public/notes/notes-page-content";

export const metadata = {
  title: "Notas do Laboratório | Estevam",
  description: "Descobertas técnicas, observações e pensamentos do workbench.",
};

export default function NotesPage() {
  return (
    <div className="pt-24">
      <NotesPageContent />
    </div>
  );
}
