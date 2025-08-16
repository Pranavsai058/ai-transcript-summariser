import React, { useState } from "react";
import UploadForm from "../src/components/UploadForm";
import PromptEditor from "../src/components/PromptEditor";
import SummaryEditor from "../src/components/SummaryEditor";
import ShareModal from "../src/components/ShareModel";

export default function Home() {
  const [prompt, setPrompt] = useState("Summarize the transcript in bullet points.");
  const [transcriptText, setTranscriptText] = useState("");
  const [summary, setSummary] = useState(null);
  const [openShare, setOpenShare] = useState(false);

  // Handle saving edited content
  const handleSaveEdits = (editedContent) => {
    setSummary(prev => ({
      ...prev,
      editedContent,
      content: editedContent // Update the main content as well
    }));
  };

  // Handle sharing summary
  const handleShare = async (recipients) => {
    try {
      // Use the edited content if available, otherwise original content
      const contentToShare = summary.editedContent || summary.content;
      await api.shareSummary({
        summaryId: summary.id,
        content: contentToShare,
        recipients
      });
      alert("Summary shared successfully!");
      setOpenShare(false);
    } catch (error) {
      console.error("Sharing failed:", error);
      alert("Failed to share summary");
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", fontFamily: "system-ui, Arial" }}>
      <h1>Mangodesk — Meeting summarizer</h1>
      
      <UploadForm 
        onText={setTranscriptText} 
        onGenerate={setSummary} 
        prompt={prompt} 
      />
      
      <PromptEditor 
        prompt={prompt} 
        setPrompt={setPrompt} 
      />
      
      {/* Display the current summary content */}
      {summary && (
        <div style={{ margin: "20px 0", padding: 16, background: "#f5f5f5" }}>
          <h3>Current Summary</h3>
          <div style={{ whiteSpace: "pre-wrap" }}>
            {summary.editedContent || summary.content}
          </div>
        </div>
      )}
      
      <SummaryEditor 
        summary={summary} 
        onSave={handleSaveEdits} 
        onShare={() => setOpenShare(true)} 
      />
      
      {openShare && (
        <ShareModal
          open={openShare}
          onClose={() => setOpenShare(false)}
          onShare={handleShare}
          defaultContent={summary?.editedContent || summary?.content || ""}
        />
      )}
    </div>
  );
}