import React, { useState, useEffect } from "react";
import { markdown } from "markdown";
import { Pencil } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export default function SolutionSummary() {
  const [refinementContent, setRefinementContent] = useState<string>("");
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editedContent, setEditedContent] = useState<string>("");

  const loadContent = () => {
    // Load only the refinement bot's conclusion
    const refinementConclusion = localStorage.getItem("ideaIncubator_refinement_conclusion");
    let content = "";

    try {
      if (refinementConclusion) {
        const parsed = JSON.parse(refinementConclusion);
        content = parsed.content || "";
      }
    } catch (error) {
      console.error("Error parsing refinement conclusion:", error);
    }

    setRefinementContent(content || "טרם הושלם תהליך שיפור וחידוד הרעיון.");
  };

  useEffect(() => {
    loadContent();
  }, []);

  const handleEditClick = () => {
    setEditedContent(refinementContent);
    setIsEditDialogOpen(true);
  };

  const handleSave = () => {
    try {
      // Save to localStorage
      localStorage.setItem("ideaIncubator_refinement_conclusion", JSON.stringify({
        content: editedContent
      }));
      
      // Update the displayed content
      setRefinementContent(editedContent);
      setIsEditDialogOpen(false);
      toast.success("הסיכום נשמר בהצלחה!");
    } catch (error) {
      console.error("Error saving content:", error);
      toast.error("אירעה שגיאה בשמירת הסיכום");
    }
  };

  // Process the markdown content
  const processedContent = markdown.toHTML(refinementContent);

  return (
    <div className="glass-card bg-primary/10 p-6 mb-6 text-lg relative">
      <button
        onClick={handleEditClick}
        className="absolute left-4 top-4 p-2 rounded-full hover:bg-primary/20 transition-colors"
        title="ערוך סיכום"
      >
        <Pencil size={20} />
      </button>
      
      <h3 className="text-xl font-bold mb-4 text-center">סיכום הפתרון</h3>
      <div 
        dangerouslySetInnerHTML={{ __html: processedContent }} 
        className="markdown-content rtl"
      />

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-2xl rtl">
          <DialogTitle className="text-2xl font-bold mb-4">עריכת סיכום</DialogTitle>
          <Textarea
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
            className="min-h-[300px] mb-4 text-lg"
            placeholder="הזן את הסיכום כאן..."
          />
          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => setIsEditDialogOpen(false)}
            >
              ביטול
            </Button>
            <Button
              onClick={handleSave}
            >
              שמירה
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
