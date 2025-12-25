import React, { useState } from "react";
import {
  uploadResumePDF,
  analyzeResume,
} from "../services/api";
import ResultView from "./ResultView";
import JobDescription from "./JobDescription";

const UploadResume = () => {
  const [resumeText, setResumeText] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePDFUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setLoading(true);
    setError("");
    setAnalysis("");

    try {
      console.log("Uploading file:", file.name, file.type);
      const response = await uploadResumePDF(file);
      console.log("Upload response:", response);
      setResumeText(response.extracted_text);
      setError("");
    } catch (err) {
      console.error("Upload error:", err);
      const errorMessage = err.response?.data?.detail || err.message || "Failed to upload PDF resume";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async () => {
    if (!resumeText.trim()) {
      setError("Please upload or paste a resume first");
      return;
    }

    setLoading(true);
    setError("");
    setAnalysis("");

    try {
      console.log("Analyzing resume...");
      const response = await analyzeResume(resumeText);
      console.log("Analysis response:", response);
      setAnalysis(response.analysis);
      setError("");
    } catch (err) {
      console.error("Analysis error:", err);
      const errorMessage = err.response?.data?.detail || err.message || "Failed to analyze resume";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <h2 style={{ color: "#2c3e50", marginBottom: "1.5rem" }}>
        Upload Resume
      </h2>

      <div style={{
        padding: "1.5rem",
        backgroundColor: "#f8f9fa",
        borderRadius: "8px",
        marginBottom: "1.5rem"
      }}>
        <label style={{
          display: "block",
          marginBottom: "0.5rem",
          fontWeight: "600",
          color: "#495057"
        }}>
          Upload Resume (PDF):
        </label>
        <input
          type="file"
          accept=".pdf"
          onChange={handlePDFUpload}
          style={{
            padding: "0.5rem",
            border: "1px solid #ced4da",
            borderRadius: "4px",
            width: "100%",
            backgroundColor: "white"
          }}
        />
      </div>

      <div style={{ marginBottom: "1.5rem" }}>
        <label style={{
          display: "block",
          marginBottom: "0.5rem",
          fontWeight: "600",
          color: "#495057"
        }}>
          Or Paste Resume Text:
        </label>
        <textarea
          rows="10"
          style={{
            width: "100%",
            padding: "0.75rem",
            fontSize: "1rem",
            border: "1px solid #ced4da",
            borderRadius: "4px",
            fontFamily: "inherit"
          }}
          value={resumeText}
          onChange={(e) => setResumeText(e.target.value)}
          placeholder="Paste resume text here..."
        />
      </div>

      <JobDescription onJobDescriptionChange={(desc) => console.log('Job description:', desc)} />

      <button
        onClick={handleAnalyze}
        disabled={loading}
        style={{
          padding: "0.75rem 2rem",
          fontSize: "1rem",
          fontWeight: "600",
          color: "white",
          backgroundColor: loading ? "#95a5a6" : "#3498db",
          border: "none",
          borderRadius: "4px",
          cursor: loading ? "not-allowed" : "pointer",
          transition: "background-color 0.3s"
        }}
        onMouseOver={(e) => {
          if (!loading) e.target.style.backgroundColor = "#2980b9";
        }}
        onMouseOut={(e) => {
          if (!loading) e.target.style.backgroundColor = "#3498db";
        }}
      >
        {loading ? "Analyzing..." : "Analyze Resume"}
      </button>

      <ResultView analysis={analysis} loading={loading} error={error} />
    </div>
  );
};

export default UploadResume;
