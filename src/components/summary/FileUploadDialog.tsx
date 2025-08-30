import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";

interface FileUploadDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (file: File | null, groupName: string) => void;
}

export default function FileUploadDialog({ isOpen, onOpenChange, onSubmit }: FileUploadDialogProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [groupName, setGroupName] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    setShowConfirmDialog(true);
  };

  const submitToServer = async () => {
    setIsLoading(true);
    setError(null);
    setShowConfirmDialog(false);

    try {
      // Get challenge and solution from localStorage
      const challengeData = localStorage.getItem("ideaIncubatorChallenge");
      const refinementConclusion = localStorage.getItem("ideaIncubator_refinement_conclusion");
      
      if (!refinementConclusion) {
        throw new Error("לא כתבתם פיץ'");
      }

      const challenge = challengeData ? JSON.parse(challengeData) : null;
      const solution = JSON.parse(refinementConclusion);

      // Create FormData object with text fields
      const formData = new FormData();
      
      // Ensure all fields are sent as text
      formData.append('group_name', groupName.toString());
      formData.append('challenge', challenge?.id?.toString() || "freestyle");
      formData.append('solution', solution.content.toString());
      
      // Append file if it exists (as the last field)
      if (selectedFile) {
        formData.append('file', selectedFile);
      }

      console.log('Sending request to:', 'https://database-manager.oria-masas-ai.workers.dev/');
      console.log('FormData contents:', {
        group_name: groupName.toString(),
        challenge: challenge?.id?.toString() || "freestyle",
        solution: solution.content.toString(),
        hasFile: !!selectedFile
      });

      const response = await fetch('https://database-manager.oria-masas-ai.workers.dev/', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
        },
        body: formData,
      }).catch(error => {
        console.error('Fetch error details:', {
          message: error.message,
          type: error.type,
          name: error.name,
          stack: error.stack
        });
        throw new Error(`Network error: ${error.message}`);
      });

      const responseData = await response.json();
      
      if (!response.ok) {
        throw new Error(JSON.stringify(responseData, null, 2));
      }

      console.log('Server response:', responseData);
      setIsSubmitted(true);
      onSubmit(selectedFile, groupName);
    } catch (error) {
      console.error('Error:', error);
      setError(error instanceof Error ? error.message : 'An unknown error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const confirmSubmit = () => {
    if (groupName.trim()) {
      submitToServer();
    }
  };

  const resetForm = () => {
    setSelectedFile(null);
    setGroupName("");
    setIsSubmitted(false);
    setShowConfirmDialog(false);
    setIsLoading(false);
    setError(null);
  };

  const handleDialogChange = (open: boolean) => {
    if (!open) {
      resetForm();
    }
    onOpenChange(open);
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handleDialogChange}>
        <DialogContent className="rtl flex flex-col items-center justify-center text-center p-6">
          <h2 className="text-2xl font-bold mb-2 text-center">סוכן השיפוט - אליהו הנביא</h2>
          
          <div className="w-32 h-32 rounded-full overflow-hidden mb-4 mx-auto">
            <img 
              src="/moshe.webp" 
              alt="אליהו הנביא" 
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "https://placehold.co/200x200/gray/white?text=משה";
              }}
            />
          </div>
          
          <p className="text-lg mb-6 text-center">אני רואה מעבר לזמן, שופט את התוצרים בעין חדה ומנבא את עתידם. אני בוחן, יורד לדקויות, ורק מה שיעמוד במבחן האמת יוכל להוביל לארץ המובטחת!
          </p>
          
          {isLoading ? (
            <div className="flex flex-col items-center justify-center gap-4">
              <Loader2 className="h-8 w-8 animate-spin" />
              <p className="text-lg">שולח את הפתרון שלכם...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center gap-4">
              <p className="text-lg text-red-500 whitespace-pre-wrap">{error}</p>
              <Button onClick={resetForm}>נסה שוב</Button>
            </div>
          ) : !isSubmitted ? (
            <div className="w-full max-w-sm space-y-4 mb-6 mx-auto">
              <div className="text-center">
                <Label htmlFor="group-name" className="block mb-2 text-center">שם ר״צ ומספר קבוצה:</Label>
                <Input
                  id="group-name"
                  type="text"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  className="w-full text-center"
                  placeholder="שם מלא של הר״צ ומספר קבוצה..."
                />
              </div>
              
              <div className="text-center">
                <Label htmlFor="file-upload" className="block mb-2 text-center">העלאת מצגת</Label>
                <div className="flex flex-col items-center gap-2">
                  <label 
                    htmlFor="file-upload" 
                    className="cursor-pointer px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-medium text-sm"
                  >
                    בחר קובץ PDF
                    <input
                      id="file-upload"
                      type="file"
                      onChange={handleFileChange}
                      className="hidden"
                      accept=".pdf"
                    />
                  </label>
                  {selectedFile && (
                    <p className="text-sm text-gray-600 mt-1">
                      {selectedFile.name}
                    </p>
                  )}
                </div>
              </div>
              
              <Button 
                onClick={handleSubmit} 
                disabled={!groupName.trim()}
                className="px-8 mx-auto"
              >
                שלח
              </Button>
            </div>
          ) : (
            <p className="text-xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 text-transparent bg-clip-text">
              תודה ששלחתם, בהצלחה בתחרות!
            </p>
          )}
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="w-auto max-w-md h-auto p-6 rtl bg-background/95 backdrop-blur-sm border-primary/20 shadow-xl mx-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold mb-2 text-center">מרוצים מהפיץ'? הזדמנות אחרונה לערוך אותו</DialogTitle>
          </DialogHeader>
          <div className="flex items-center justify-center gap-4 mt-4">
            <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
              לערוך
            </Button>
            <Button onClick={confirmSubmit}>
              מרוצים
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
